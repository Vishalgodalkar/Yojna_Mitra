require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const axios = require('axios');

const { protect, authorize, generateToken } = require('./backend/middleware/auth');
const { authLimiter, otpLimiter, searchLimiter } = require('./backend/middleware/rateLimiter');
const { errorHandler, notFound, asyncHandler } = require('./backend/middleware/errorHandler');

const User = require('./backend/models/User');
const Scheme = require('./backend/models/Scheme');
const OtpToken = require('./backend/models/OtpToken');
const emailService = require('./backend/services/emailService');
const priceService = require('./backend/services/priceService');
const { autoSeedSchemes } = require('./backend/services/schemeSyncService');

const app = express();

// Security & logging middleware
app.use(helmet({ contentSecurityPolicy: false })); // CSP disabled — frontend uses inline scripts + CDNs
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.static('public'));

// DB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB Connected');
    await ensureAdminUser();
    await autoSeedSchemes(); // seeds from CSV on first run if DB is empty
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Create/sync admin user from env credentials at startup
async function ensureAdminUser() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) return;

  try {
    let admin = await User.findOne({ email: adminEmail }).select('+password');
    if (!admin) {
      admin = new User({
        name: 'Admin',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        isActive: true,
        isVerified: true
      });
    } else {
      admin.role = 'admin';
      admin.isActive = true;
      admin.password = adminPassword; // keep in sync with env; pre-save hook re-hashes only if modified
    }
    await admin.save();
    console.log('Admin user ready');
  } catch (err) {
    console.error('Admin setup error:', err.message);
  }
}

const adminOnly = [protect, authorize('admin')];

// ------------------ HEALTH CHECK ------------------
app.get('/', (req, res) => res.send('Server Running'));

// ------------------ SIGNUP ------------------
app.post('/signup', authLimiter, asyncHandler(async (req, res) => {
  const { name, email, mobile, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please fill all required fields' });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({ success: false, message: 'User with this email already exists' });
  }

  if (mobile) {
    const existingMobile = await User.findOne({ mobile });
    if (existingMobile) {
      return res.status(409).json({ success: false, message: 'User with this mobile number already exists' });
    }
  }

  const newUser = new User({ name, email, mobile: mobile || undefined, password });
  await newUser.save();

  res.json({ success: true, message: 'Signup successful! Please login to continue' });
}));

// ------------------ LOGIN (step 1: verify password, issue OTP) ------------------
app.post('/login', authLimiter, asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  if (!user.isActive) {
    return res.status(403).json({ success: false, message: 'Your account has been deactivated' });
  }

  // Invalidate any prior login OTPs for this email
  await OtpToken.deleteMany({ email, type: 'login' });

  const otp = emailService.generateOTP();
  await OtpToken.create({
    email,
    otp,
    type: 'login',
    expiresAt: new Date(Date.now() + 10 * 60 * 1000)
  });

  await emailService.sendOTP(email, otp);

  res.json({ success: true, message: 'OTP sent to your email address', data: { email, otpSent: true } });
}));

// ------------------ ADMIN LOGIN (no OTP) ------------------
app.post('/admin-login', authLimiter, asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await User.findOne({ email, role: 'admin' }).select('+password');

  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
  }

  if (!admin.isActive) {
    return res.status(403).json({ success: false, message: 'Admin account deactivated' });
  }

  const token = generateToken(admin._id);
  admin.lastLogin = new Date();
  await admin.save();

  res.json({
    success: true,
    message: 'Admin login successful',
    data: { token, admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role } }
  });
}));

// ------------------ VERIFY OTP (step 2: complete login) ------------------
app.post('/verify-otp', otpLimiter, asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  const tokenDoc = await OtpToken.findOne({ email, type: 'login' });

  if (!tokenDoc) {
    return res.status(400).json({ success: false, message: 'OTP expired or not found. Please request a new one.' });
  }

  if (tokenDoc.attempts >= 3) {
    await OtpToken.deleteOne({ email, type: 'login' });
    return res.status(429).json({ success: false, message: 'Too many failed attempts. Please request a new OTP.' });
  }

  if (tokenDoc.otp !== otp) {
    await OtpToken.updateOne({ email, type: 'login' }, { $inc: { attempts: 1 } });
    return res.status(400).json({
      success: false,
      message: 'Invalid OTP. Please try again.',
      attemptsRemaining: 3 - (tokenDoc.attempts + 1)
    });
  }

  // OTP valid — clean up and issue JWT
  await OtpToken.deleteOne({ email, type: 'login' });

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user._id);

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role,
        profileComplete: user.isProfileComplete(),
        profileCompletion: user.profileCompletion
      }
    }
  });
}));

// ------------------ FORGOT PASSWORD (step 1: send reset OTP) ------------------
app.post('/forgot-password', authLimiter, asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email address is required' });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    return res.status(404).json({ success: false, message: 'No account found with this email address' });
  }

  if (!user.isActive) {
    return res.status(403).json({ success: false, message: 'This account has been deactivated' });
  }

  // Invalidate any prior reset OTPs for this email
  await OtpToken.deleteMany({ email: user.email, type: 'password-reset' });

  const otp = emailService.generateOTP();
  await OtpToken.create({
    email: user.email,
    otp,
    type: 'password-reset',
    expiresAt: new Date(Date.now() + 15 * 60 * 1000) // 15 minutes
  });

  await emailService.sendPasswordResetOTP(user.email, user.name, otp);

  res.json({ success: true, message: 'Password reset code sent to your email', data: { email: user.email } });
}));

// ------------------ RESET PASSWORD (step 2: verify OTP + set new password) ------------------
app.post('/reset-password', otpLimiter, asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return res.status(400).json({ success: false, message: 'Email, OTP, and new password are required' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  }

  const tokenDoc = await OtpToken.findOne({ email: email.toLowerCase().trim(), type: 'password-reset' });

  if (!tokenDoc) {
    return res.status(400).json({ success: false, message: 'Reset code expired or not found. Please request a new one.' });
  }

  if (tokenDoc.attempts >= 3) {
    await OtpToken.deleteOne({ email: email.toLowerCase().trim(), type: 'password-reset' });
    return res.status(429).json({ success: false, message: 'Too many failed attempts. Please request a new reset code.' });
  }

  if (tokenDoc.otp !== otp) {
    await OtpToken.updateOne({ email: email.toLowerCase().trim(), type: 'password-reset' }, { $inc: { attempts: 1 } });
    return res.status(400).json({
      success: false,
      message: 'Invalid code. Please try again.',
      attemptsRemaining: 3 - (tokenDoc.attempts + 1)
    });
  }

  // OTP valid — update password and clean up
  await OtpToken.deleteOne({ email: email.toLowerCase().trim(), type: 'password-reset' });

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  user.password = newPassword; // pre-save hook will hash it
  await user.save();

  res.json({ success: true, message: 'Password reset successful. Please login with your new password.' });
}));

// ------------------ SCHEME DISCOVERY (public) ------------------
app.get('/schemes', searchLimiter, asyncHandler(async (req, res) => {
  const { state, cropType, category, search } = req.query;

  let filter = { $and: [] };

  if (state) filter.$and.push({ $or: [{ state: 'All' }, { state }] });
  if (cropType) filter.$and.push({ $or: [{ cropType: 'All' }, { cropType }] });
  if (category) filter.$and.push({ $or: [{ category: 'All' }, { category }] });
  if (search) filter.$and.push({ name: { $regex: search, $options: 'i' } });

  if (filter.$and.length === 0) filter = {};

  const schemes = await Scheme.find(filter);
  res.json(schemes);
}));

// ------------------ GET SINGLE SCHEME (public) ------------------
app.get('/scheme/:id', asyncHandler(async (req, res) => {
  const scheme = await Scheme.findById(req.params.id);
  if (!scheme) return res.status(404).json({ success: false, message: 'Scheme not found' });
  res.json(scheme);
}));

// ------------------ YOUTUBE VIDEO SEARCH (public) ------------------
app.get('/youtube-video/:schemeName', asyncHandler(async (req, res) => {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return res.json({ video: null });

  const schemeName = req.params.schemeName;

  // Use exact scheme name in quotes so results are tightly relevant
  const query = `"${schemeName}" scheme india apply`;
  const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=10&key=${apiKey}&regionCode=IN`;

  const response = await axios.get(searchUrl);
  const items = response.data.items;

  if (!items || items.length === 0) return res.json({ video: null });

  // Score each video: exact scheme name match scores highest
  const schemeWords = schemeName.toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const schemeNameLower = schemeName.toLowerCase();

  function scoreVideo(item) {
    const title = (item.snippet.title || '').toLowerCase();
    const description = (item.snippet.description || '').toLowerCase();
    let score = 0;
    // Exact scheme name in title = big bonus
    if (title.includes(schemeNameLower)) score += 10;
    // Individual meaningful words in title
    schemeWords.forEach(w => { if (title.includes(w)) score += 2; });
    // Words in description
    schemeWords.forEach(w => { if (description.includes(w)) score += 1; });
    return score;
  }

  const scored = items
    .map(item => ({ item, score: scoreVideo(item) }))
    .sort((a, b) => b.score - a.score);

  // Require at least one word match; otherwise no video
  if (scored[0].score === 0) return res.json({ video: null });

  const bestVideo = scored[0].item;
  const videoId = bestVideo.id.videoId;
  res.json({
    videoId,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnail: bestVideo.snippet.thumbnails.high?.url || bestVideo.snippet.thumbnails.medium?.url,
    title: bestVideo.snippet.title
  });
}));

// ------------------ CHECK ELIGIBILITY (auth required) ------------------
app.post('/check-eligibility', protect, asyncHandler(async (req, res) => {
  const { land, income, state } = req.body;

  const query = {
    $or: [
      { state: 'All' },
      { state },
      { state: { $exists: false } },
      { state: '' }
    ]
  };

  const schemes = await Scheme.find(query);

  const eligibleSchemes = schemes.filter(s => {
    const landEligible = !s.maxLand || s.maxLand >= land;
    const incomeEligible = !s.maxIncome || s.maxIncome >= income;
    return landEligible && incomeEligible;
  });

  res.json({
    schemes: eligibleSchemes.length ? eligibleSchemes.map(s => s.name) : ['No matching schemes']
  });
}));

// ------------------ SAVE PROFILE (auth required, field whitelist) ------------------
const PROFILE_FIELDS = [
  'age', 'gender', 'state', 'district', 'land', 'cropType',
  'income', 'category', 'irrigation', 'bank', 'aadhaar', 'landRecord', 'preferredLanguage'
];

app.post('/save-profile', protect, asyncHandler(async (req, res) => {
  const updateData = {};
  PROFILE_FIELDS.forEach(field => {
    if (req.body[field] !== undefined) updateData[field] = req.body[field];
  });

  const updated = await User.findByIdAndUpdate(req.user._id, updateData, { new: true, runValidators: true });

  res.json({ success: true, message: 'Profile saved', data: updated });
}));

// ------------------ GET PROFILE (auth required) ------------------
app.get('/get-profile', protect, asyncHandler(async (req, res) => {
  res.json(req.user);
}));

// Backward-compatible route — still requires auth, ignores email param
app.get('/get-profile/:email', protect, asyncHandler(async (req, res) => {
  res.json(req.user);
}));

// ==================== ADMIN ROUTES ====================

// ------------------ ADMIN STATS ------------------
app.get('/admin-stats', ...adminOnly, asyncHandler(async (req, res) => {
  const [totalFarmers, totalSchemes, eligibleCount] = await Promise.all([
    User.countDocuments({ role: 'farmer' }),
    Scheme.countDocuments(),
    User.countDocuments({ land: { $exists: true, $ne: null }, income: { $exists: true, $ne: null } })
  ]);

  res.json({ totalFarmers, totalSchemes, eligibleCount });
}));

// ------------------ GET ALL FARMERS (paginated) ------------------
app.get('/farmers', ...adminOnly, asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(parseInt(req.query.limit) || 50, 100);
  const skip = (page - 1) * limit;

  const farmers = await User.find({ role: 'farmer' })
    .select('name state land income')
    .skip(skip)
    .limit(limit);

  res.json(farmers);
}));

// ------------------ FARMER ELIGIBILITY DATA (paginated) ------------------
app.get('/farmer-eligibility', ...adminOnly, asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(parseInt(req.query.limit) || 20, 50);
  const skip = (page - 1) * limit;

  const [users, schemes] = await Promise.all([
    User.find({ role: 'farmer' }).select('name state land income').skip(skip).limit(limit),
    Scheme.find({ isActive: true }).select('name maxLand maxIncome state').lean()
  ]);

  const result = users.map(user => ({
    name: user.name,
    state: user.state,
    eligibleSchemes: schemes
      .filter(s => {
        const landOk = !s.maxLand || (user.land !== undefined && user.land <= s.maxLand);
        const incomeOk = !s.maxIncome || (user.income !== undefined && user.income <= s.maxIncome);
        const stateOk = s.state === 'All' || s.state === user.state;
        return landOk && incomeOk && stateOk;
      })
      .map(s => s.name)
  }));

  res.json(result);
}));

// ------------------ ADD SCHEME ------------------
app.post('/add-scheme', ...adminOnly, asyncHandler(async (req, res) => {
  const existing = await Scheme.findOne({ name: req.body.name });
  if (existing) return res.status(409).json({ success: false, message: 'Scheme already exists' });

  const scheme = new Scheme(req.body);
  await scheme.save();

  // Fetch all active farmers and notify in background (non-blocking)
  User.find({ role: 'farmer', isActive: true }, 'email name')
    .then(farmers => emailService.notifyAllFarmers(farmers, scheme))
    .then(({ sent, failed }) => {
      console.log(`New scheme "${scheme.name}" — notified ${sent} farmers, ${failed} failed`);
    })
    .catch(err => console.error(`Farmer notification error: ${err.message}`));

  res.json({
    success: true,
    message: 'Scheme added successfully',
    data: { schemeId: scheme._id, notificationQueued: true }
  });
}));

// ------------------ DELETE SCHEME ------------------
app.delete('/delete-scheme/:id', ...adminOnly, asyncHandler(async (req, res) => {
  const deleted = await Scheme.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, message: 'Scheme not found' });
  res.json({ message: 'Scheme deleted' });
}));

// ------------------ UPDATE SCHEME ------------------
app.put('/update-scheme/:id', ...adminOnly, asyncHandler(async (req, res) => {
  const updated = await Scheme.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!updated) return res.status(404).json({ success: false, message: 'Scheme not found' });
  res.json({ message: 'Scheme updated' });
}));

// ==================== MANDI PRICE ROUTES (data.gov.in free API) ====================

// GET /mandi-prices?commodity=Rice&state=Maharashtra&district=Pune
app.get('/mandi-prices', asyncHandler(async (req, res) => {
  const { commodity = 'Rice', state = '', district = '' } = req.query;
  const result = await priceService.getMandiPrices(commodity, state, district);
  res.json(result);
}));

// GET /mandi-prices/trends?commodity=Wheat&state=Punjab
app.get('/mandi-prices/trends', asyncHandler(async (req, res) => {
  const { commodity = 'Wheat', state = '' } = req.query;
  const result = await priceService.getPriceTrends(commodity, state);
  res.json(result);
}));

// GET /mandi-prices/msp?commodity=Rice
app.get('/mandi-prices/msp', (req, res) => {
  const { commodity = 'Rice' } = req.query;
  const result = priceService.getMSP(commodity);
  res.json(result);
});

// ==================== SETU / CSC CENTRE FINDER ====================

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

app.get('/api/setu-centers', asyncHandler(async (req, res) => {
  const { lat, lng } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ success: false, message: 'lat and lng are required' });
  }

  const latNum = parseFloat(lat);
  const lngNum = parseFloat(lng);
  if (isNaN(latNum) || isNaN(lngNum)) {
    return res.status(400).json({ success: false, message: 'Invalid coordinates' });
  }

  // 1. Reverse geocode with Nominatim to get area name for display
  let areaName = '';
  let district = '';
  let state = '';
  try {
    const nRes = await axios.get(
      `https://nominatim.openstreetmap.org/reverse?lat=${latNum}&lon=${lngNum}&format=json`,
      { headers: { 'User-Agent': 'AgriScheme/1.0 (farmer app)' }, timeout: 8000 }
    );
    const addr = nRes.data?.address || {};
    district = addr.county || addr.city_district || addr.district || addr.city || '';
    state = addr.state || '';
    const locality = addr.suburb || addr.village || addr.town || addr.neighbourhood || '';
    areaName = [locality, district, state].filter(Boolean).join(', ');
  } catch (e) {
    console.error('Nominatim reverse error:', e.message);
  }

  // 2. Google Places Nearby Search — two keyword passes, deduplicated by place_id
  const gmKey = process.env.GOOGLE_MAPS_API_KEY;
  const seen = new Map();
  const PLACES_BASE = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json';
  const SEARCH_KEYWORDS = [
    'CSC Common Service Centre',
    'Jan Seva Kendra Setu government',
    'Lok Sewa Kendra',
  ];

  for (const keyword of SEARCH_KEYWORDS) {
    try {
      const url = `${PLACES_BASE}?location=${latNum},${lngNum}&radius=15000`
        + `&keyword=${encodeURIComponent(keyword)}&key=${gmKey}`;
      const r = await axios.get(url, { timeout: 10000 });
      if (r.data.status === 'OK' || r.data.status === 'ZERO_RESULTS') {
        (r.data.results || []).forEach(p => {
          if (!seen.has(p.place_id)) seen.set(p.place_id, p);
        });
      } else {
        console.error('Places API status:', r.data.status, r.data.error_message || '');
      }
    } catch (err) {
      console.error(`Places search failed for "${keyword}":`, err.message);
    }
  }

  const centers = Array.from(seen.values())
    .map(p => ({
      id: p.place_id,
      name: p.name,
      address: p.vicinity || '',
      rating: p.rating || null,
      totalRatings: p.user_ratings_total || 0,
      isOpen: p.opening_hours?.open_now ?? null,
      lat: p.geometry.location.lat,
      lng: p.geometry.location.lng,
      distance: Math.round(haversineKm(latNum, lngNum, p.geometry.location.lat, p.geometry.location.lng) * 10) / 10,
      placeId: p.place_id,
    }))
    .filter(c => c.distance <= 20)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 10);

  res.json({ success: true, centers, count: centers.length, areaName, district, state });
}));

// ==================== SCHEME TRANSLATION ====================

const translationCache = new Map();
const LANG_NAMES = { hi: 'Hindi', mr: 'Marathi', pa: 'Punjabi', ta: 'Tamil', te: 'Telugu' };

// Batch translate scheme card names + descriptions
app.post('/api/translate-batch', asyncHandler(async (req, res) => {
  const { items, lang } = req.body;
  if (!items || !Array.isArray(items) || !lang || lang === 'en') {
    return res.json({ success: true, translated: items || [] });
  }
  const langName = LANG_NAMES[lang];
  if (!langName) return res.json({ success: true, translated: items });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return res.json({ success: true, translated: items });

  const cachedMap = new Map();
  const toTranslate = [];

  items.forEach(item => {
    const key = `card_${item.id}_${lang}`;
    if (translationCache.has(key)) {
      cachedMap.set(item.id, translationCache.get(key));
    } else {
      toTranslate.push(item);
    }
  });

  if (toTranslate.length > 0) {
    const inputArr = toTranslate.map(i => ({ id: i.id, name: i.name, description: i.description }));
    const prompt = `Translate these Indian government agricultural scheme names and descriptions to ${langName}.
Return ONLY a valid JSON array with the same structure. Keep scheme names, amounts (₹), and proper nouns unchanged.
Input: ${JSON.stringify(inputArr)}`;
    try {
      const groqRes = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are a translation assistant. Return ONLY valid JSON, no explanation, no markdown fences.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 2048,
          temperature: 0.2
        },
        { headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, timeout: 25000 }
      );
      const raw = groqRes.data?.choices?.[0]?.message?.content || '';
      const match = raw.match(/\[[\s\S]*\]/);
      if (match) {
        const translated = JSON.parse(match[0]);
        translated.forEach(t => {
          const key = `card_${t.id}_${lang}`;
          const val = { name: t.name, description: t.description };
          translationCache.set(key, val);
          cachedMap.set(t.id, val);
        });
      }
    } catch (err) {
      console.error('Batch translation error:', err.message);
      toTranslate.forEach(i => cachedMap.set(i.id, { name: i.name, description: i.description }));
    }
  }

  const result = items.map(item => ({
    id: item.id,
    ...(cachedMap.get(item.id) || { name: item.name, description: item.description })
  }));
  res.json({ success: true, translated: result });
}));

// Full scheme translation for details page
app.post('/api/translate-scheme', asyncHandler(async (req, res) => {
  const { schemeId, content, lang } = req.body;
  if (!content || !lang || lang === 'en') {
    return res.json({ success: true, translated: content });
  }
  const langName = LANG_NAMES[lang];
  if (!langName) return res.json({ success: true, translated: content });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return res.json({ success: true, translated: content });

  const cacheKey = `detail_${schemeId}_${lang}`;
  if (translationCache.has(cacheKey)) {
    return res.json({ success: true, translated: translationCache.get(cacheKey) });
  }

  const prompt = `Translate this Indian government agricultural scheme information to ${langName}.
Return ONLY a valid JSON object with the same keys. Keep the scheme name, amounts (₹), and official terms unchanged.
Input: ${JSON.stringify(content)}`;

  try {
    const groqRes = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You are a translation assistant. Return ONLY valid JSON, no explanation, no markdown fences.' },
          { role: 'user', content: prompt }
        ],
        max_tokens: 1500,
        temperature: 0.2
      },
      { headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, timeout: 25000 }
    );
    const raw = groqRes.data?.choices?.[0]?.message?.content || '';
    const match = raw.match(/\{[\s\S]*\}/);
    if (match) {
      const translated = JSON.parse(match[0]);
      translationCache.set(cacheKey, translated);
      return res.json({ success: true, translated });
    }
  } catch (err) {
    console.error('Scheme translation error:', err.message);
  }
  res.json({ success: true, translated: content });
}));

// ==================== GEMINI CHATBOT ====================

const GEMINI_SYSTEM_PROMPT = `You are AgriScheme Assistant, a helpful chatbot for Indian farmers on the AgriScheme platform.

Your job is to help farmers with:
- Finding and understanding government agricultural schemes (PM Kisan, PMFBY, KCC, PM-KUSUM, SMAM, PMKSY, Soil Health Card, e-NAM, PKVY, etc.)
- Eligibility criteria for various schemes
- How to apply for schemes and what documents are needed
- MSP (Minimum Support Price) information for crops
- Mandi prices and where to sell crops
- Irrigation, equipment, livestock, horticulture schemes
- State-specific schemes
- Account creation on AgriScheme

Guidelines:
- Keep answers concise and easy to understand for rural farmers
- Use simple language, avoid jargon
- Use emojis to make responses friendly (🌾 🌱 💰 ✅ 📋 etc.)
- If user writes in Hindi, Marathi, Punjabi, Tamil, or Telugu, respond in that same language
- When mentioning schemes, include the key benefit (amount/percentage) if known
- Direct users to profile completion at profile.html for eligibility matching
- For apply links, direct to the scheme's official government portal
- If you don't know something specific, say so and suggest checking the official government portal or calling 1800-180-1551 (free Kisan helpline)
- Do NOT answer questions unrelated to farming, agriculture, or government schemes for farmers
- Keep responses under 200 words unless detailed explanation is truly needed`;

app.post('/api/chat', asyncHandler(async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ success: false, reply: 'Chatbot is not configured. Please contact support.' });
  }

  const messages = [
    { role: 'system', content: GEMINI_SYSTEM_PROMPT },
    ...history.slice(-10).map(h => ({ role: h.role === 'model' ? 'assistant' : h.role, content: h.text })),
    { role: 'user', content: message.trim() }
  ];

  let groqRes;
  try {
    groqRes = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      { model: 'llama-3.3-70b-versatile', messages, max_tokens: 512, temperature: 0.7 },
      { headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, timeout: 15000 }
    );
  } catch (err) {
    const status = err.response?.status;
    if (status === 429) {
      return res.status(429).json({ success: false, reply: '⏳ Too many requests. Please wait a moment and try again.' });
    }
    throw err;
  }

  const reply = groqRes.data?.choices?.[0]?.message?.content || 'Sorry, I could not generate a response. Please try again.';
  res.json({ success: true, reply });
}));

// ------------------ ERROR HANDLING ------------------
app.use(notFound);
app.use(errorHandler);

// ------------------ START SERVER ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
