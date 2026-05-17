const API = "http://localhost:5000";

// Module-level scheme cache for re-translation on language change
let _cachedSchemes = [];
let _cachedEligibleSchemes = [];
let _cachedSchemeDetail = null;

async function translateAndApplyCards(schemes, descMaxLen) {
  const lang = (window.i18n && window.i18n.current) || localStorage.getItem('agri_lang') || 'en';
  const maxLen = descMaxLen || 130;

  if (lang === 'en') {
    schemes.forEach(s => {
      const card = document.querySelector(`[data-scheme-id="${s._id}"]`);
      if (!card) return;
      const nameEl = card.querySelector('.scheme-name');
      const descEl = card.querySelector('.scheme-desc');
      if (nameEl) nameEl.textContent = s.name || '';
      if (descEl) {
        const d = s.description || 'Government scheme for farmers';
        descEl.textContent = d.length > maxLen ? d.substring(0, maxLen) + '…' : d;
      }
    });
    return;
  }

  const items = schemes.map(s => ({
    id: s._id,
    name: s.name || '',
    description: s.description ? s.description.substring(0, 300) : ''
  }));

  try {
    const res = await fetch('/api/translate-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, lang })
    });
    const data = await res.json();
    if (!data.success || !data.translated) return;

    data.translated.forEach(t => {
      const card = document.querySelector(`[data-scheme-id="${t.id}"]`);
      if (!card) return;
      const nameEl = card.querySelector('.scheme-name');
      const descEl = card.querySelector('.scheme-desc');
      if (nameEl && t.name) nameEl.textContent = t.name;
      if (descEl && t.description) {
        descEl.textContent = t.description.length > maxLen ? t.description.substring(0, maxLen) + '…' : t.description;
      }
    });
  } catch (err) {
    console.error('Card translation error:', err);
  }
}

async function translateAndApplyDetails(s) {
  const lang = (window.i18n && window.i18n.current) || localStorage.getItem('agri_lang') || 'en';

  if (lang === 'en') {
    const nameEl = document.getElementById('name');
    if (nameEl) nameEl.textContent = s.name || '-';
    const descEl = document.getElementById('description');
    if (descEl) descEl.textContent = s.description || '-';
    _renderBenefits(s.benefits);
    _renderEligibility(s.eligibility);
    _renderDocuments(s.documents);
    return;
  }

  const content = {
    name: s.name,
    description: s.description,
    benefits: s.benefits,
    eligibility: s.eligibility,
    documents: s.documents
  };

  try {
    const res = await fetch('/api/translate-scheme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schemeId: s._id, content, lang })
    });
    const data = await res.json();
    if (!data.success || !data.translated) return;
    const t = data.translated;

    const nameEl = document.getElementById('name');
    if (nameEl && t.name) nameEl.textContent = t.name;
    const descEl = document.getElementById('description');
    if (descEl && t.description) descEl.textContent = t.description;
    _renderBenefits(t.benefits || s.benefits);
    _renderEligibility(t.eligibility || s.eligibility);
    _renderDocuments(t.documents || s.documents);
  } catch (err) {
    console.error('Details translation error:', err);
  }
}

function _renderBenefits(benefits) {
  const el = document.getElementById('benefits');
  if (!el || !benefits || !benefits.length) return;
  el.innerHTML = '';
  benefits.forEach(b => {
    el.innerHTML += `
      <div class="bg-green-50 border border-green-100 p-5 rounded-2xl">
        <div class="flex items-start gap-3">
          <div class="bg-green-100 p-2 rounded-xl">✅</div>
          <p class="text-gray-700 font-medium">${b}</p>
        </div>
      </div>`;
  });
}

function _renderEligibility(eligibility) {
  const el = document.getElementById('eligibility');
  if (!el || !eligibility || !eligibility.length) return;
  el.innerHTML = '';
  eligibility.forEach(e => {
    el.innerHTML += `
      <div class="bg-white border rounded-2xl p-5 flex items-center gap-4">
        <div class="bg-blue-100 text-blue-700 p-3 rounded-xl">✔</div>
        <p class="text-gray-700 font-medium">${e}</p>
      </div>`;
  });
}

function _renderDocuments(documents) {
  const el = document.getElementById('documents');
  if (!el || !documents || !documents.length) return;
  el.innerHTML = '';
  documents.forEach(d => {
    el.innerHTML += `
      <div class="bg-gray-50 border rounded-2xl p-4 flex items-center gap-3">
        <div class="bg-gray-200 p-2 rounded-lg">📄</div>
        <p class="font-medium text-gray-700">${d}</p>
      </div>`;
  });
}


// ------------------ PROTECT APP PAGE ------------------
(function () {
  const path = window.location.pathname;

  if (path.includes("app.html")) {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login first ❌");
      window.location.href = "login.html";
    }
  }
})();

// ------------------ SIGNUP ------------------
async function signup() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all required fields ❌");
    return;
  }

  // Validate email format
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address ❌");
    return;
  }

  // Validate mobile if provided
  if (mobile && !/^[6-9]\d{9}$/.test(mobile)) {
    alert("Please enter a valid 10-digit Indian mobile number ❌");
    return;
  }

  // Validate password length
  if (password.length < 6) {
    alert("Password must be at least 6 characters ❌");
    return;
  }

  try {
    const res = await fetch(API + "/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, mobile: mobile || undefined, password })
    });

    const data = await res.json();
    alert(data.message);

    if (data.success) {
      window.location.href = "login.html";
    }
  } catch (error) {
    console.error("Signup error:", error);
    alert("Network error. Please try again ❌");
  }
}

// ------------------ LOGIN ------------------
async function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please fill all fields ❌");
    return;
  }

  // Validate email format
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address ❌");
    return;
  }

  try {
    const res = await fetch(API + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!data.success) {
      alert(data.message || "Invalid email or password ❌");
      return;
    }

    // Store email temporarily for OTP verification
    sessionStorage.setItem("loginEmail", email);
    
    alert(data.message || "OTP sent to your email! Please check your inbox 📧");
    document.getElementById("otpSection").style.display = "block";
  } catch (error) {
    console.error("Login error:", error);
    alert("Network error. Please try again ❌");
  }
}

// ------------------ VERIFY OTP ------------------
async function verifyOTP() {
  const email = sessionStorage.getItem("loginEmail") || document.getElementById("email").value.trim();
  const otp = document.getElementById("otp").value.trim();

  if (!otp || otp.length !== 4) {
    alert("Please enter a valid 4-digit OTP ❌");
    return;
  }

  // Validate OTP is numeric
  if (!/^\d{4}$/.test(otp)) {
    alert("OTP must be 4 digits ❌");
    return;
  }

  try {
    const res = await fetch(API + "/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp })
    });

    const data = await res.json();

    if (data.success) {
      // Clear temporary email storage
      sessionStorage.removeItem("loginEmail");
      
      // Store user email and token
      localStorage.setItem("user", email);
      localStorage.setItem("token", data.data.token);

      const user = data.data.user;

      alert(data.message || "Login successful! ✅");

      if (!user.profileComplete) {
        window.location.href = "profile.html";
      } else {
        window.location.href = "app.html";
      }

    } else {
      alert(data.message || "Invalid OTP ❌");
      
      // Show remaining attempts if available
      if (data.attemptsRemaining !== undefined) {
        alert(`Attempts remaining: ${data.attemptsRemaining}`);
      }
    }
  } catch (error) {
    console.error("OTP verification error:", error);
    alert("Network error. Please try again ❌");
  }
}

// ------------------ SAVE PROFILE ------------------
async function saveProfile() {
  const token = localStorage.getItem("token");

  const data = {
    age: document.getElementById("age")?.value,
    gender: document.getElementById("gender")?.value,
    state: document.getElementById("state")?.value,
    district: document.getElementById("district")?.value,
    land: Number(document.getElementById("land")?.value),
    cropType: document.getElementById("cropType")?.value,
    income: Number(document.getElementById("income")?.value),
    category: document.getElementById("category")?.value,
    irrigation: document.getElementById("irrigation")?.value,
    bank: document.getElementById("bank")?.checked,
    aadhaar: document.getElementById("aadhaar")?.checked,
    landRecord: document.getElementById("landRecord")?.checked
  };

  const res = await fetch(API + "/save-profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  alert(result.message || "Profile saved ✅");
  window.location.href = "app.html";
}

// ------------------ LOAD PROFILE ------------------
async function loadProfile() {
  const token = localStorage.getItem("token");

  const res = await fetch(API + "/get-profile", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const user = await res.json();

  if (!user) return;

  document.getElementById("p_name").textContent = user.name || "-";
  document.getElementById("p_email").textContent = user.email || "-";
  document.getElementById("p_mobile").textContent = user.mobile || "-";
  document.getElementById("p_age").textContent = user.age || "-";
  document.getElementById("p_state").textContent = user.state || "-";
  document.getElementById("p_land").textContent = user.land || "-";
  document.getElementById("p_income").textContent = user.income || "-";
}

// ------------------ LOAD PROFILE FORM ------------------
async function loadProfileForm() {
  const token = localStorage.getItem("token");

  const res = await fetch(API + "/get-profile", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const user = await res.json();

  if (!user) return;

  document.getElementById("age").value = user.age || "";
  document.getElementById("gender").value = user.gender || "";
  document.getElementById("state").value = user.state || "";
  document.getElementById("district").value = user.district || "";
  document.getElementById("land").value = user.land || "";
  document.getElementById("cropType").value = user.cropType || "";
  document.getElementById("income").value = user.income || "";
  document.getElementById("category").value = user.category || "";
  document.getElementById("irrigation").value = user.irrigation || "";
  document.getElementById("bank").checked = user.bank || false;
  document.getElementById("aadhaar").checked = user.aadhaar || false;
  document.getElementById("landRecord").checked = user.landRecord || false;
}

// ------------------ ELIGIBILITY HELPERS ------------------
let _cachedUserProfile = null;

async function fetchUserProfileCached() {
  if (_cachedUserProfile) return _cachedUserProfile;
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const res = await fetch(API + "/get-profile", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (res.ok) _cachedUserProfile = await res.json();
  } catch (e) {}
  return _cachedUserProfile;
}

// Returns true (eligible), false (not eligible), or null (can't determine — profile incomplete)
function isEligible(user, scheme) {
  if (!user || (user.land === undefined && user.income === undefined)) return null;
  const landOk = !scheme.maxLand || (user.land !== undefined && Number(user.land) <= scheme.maxLand);
  const incomeOk = !scheme.maxIncome || (user.income !== undefined && Number(user.income) <= scheme.maxIncome);
  const stateOk = !scheme.state || scheme.state === "All" || scheme.state === user.state;
  const cropOk = !scheme.cropType || scheme.cropType === "All" || !user.cropType || scheme.cropType === user.cropType;
  return landOk && incomeOk && stateOk && cropOk;
}

// ------------------ SCHEME DISCOVERY ------------------
async function loadAllSchemes(categoryFilter = "") {
  const user = await fetchUserProfileCached();

  const state = document.getElementById("state")?.value || "";
  const cropType = document.getElementById("cropType")?.value || "";
  const category = categoryFilter || document.getElementById("category")?.value || "";
  const search = document.getElementById("search")?.value || "";

  const url = `${API}/schemes?state=${encodeURIComponent(state)}&cropType=${encodeURIComponent(cropType)}&category=${encodeURIComponent(category)}&search=${encodeURIComponent(search)}`;

  const list = document.getElementById("schemeList");
  if (!list) return;

  list.innerHTML = `
    <div class="col-span-full text-center py-16">
      <div class="text-5xl mb-4">🌾</div>
      <p class="text-gray-500 text-lg">Loading schemes...</p>
    </div>
  `;

  try {
    const res = await fetch(url);
    const data = await res.json();

    list.innerHTML = "";

    if (!data || data.length === 0) {
      list.innerHTML = `
        <div class="col-span-full bg-white rounded-3xl p-10 shadow text-center">
          <h2 class="text-2xl font-bold text-gray-700 mb-3">No Schemes Found</h2>
          <p class="text-gray-500">Try changing filters or search terms.</p>
        </div>
      `;
      return;
    }

    // Sort: eligible schemes first (if user profile is available)
    let sorted = [...data];
    if (user) {
      sorted.sort((a, b) => {
        const ea = isEligible(user, a);
        const eb = isEligible(user, b);
        if (ea === true && eb !== true) return -1;
        if (ea !== true && eb === true) return 1;
        return 0;
      });
    }

    // Summary bar shown when user is logged in
    if (user) {
      const eligibleCount = sorted.filter(s => isEligible(user, s) === true).length;
      const bar = document.createElement("div");
      bar.className = "col-span-full bg-green-50 border-2 border-green-200 rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-2 mb-2";
      bar.innerHTML = `
        <p class="text-green-800 font-semibold text-lg">
          You are eligible for <span class="text-green-700 font-bold">${eligibleCount}</span> of ${data.length} schemes
        </p>
        <span class="text-sm text-green-600 bg-green-100 px-3 py-1 rounded-full">Eligible schemes shown first</span>
      `;
      list.appendChild(bar);
    }

    sorted.forEach(s => {
      const eligible = isEligible(user, s);

      let badge = "";
      if (eligible === true) {
        badge = `<span class="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-bold">✓ Eligible</span>`;
      } else if (eligible === false) {
        badge = `<span class="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full font-semibold">Not Eligible</span>`;
      }

      const borderColor = eligible === true ? "border-green-300" : "border-gray-100";
      const btnStyle = eligible === true
        ? "border-green-700 text-green-700 hover:bg-green-700 hover:text-white"
        : "border-gray-300 text-gray-600 hover:bg-gray-50";

      const card = document.createElement("div");
      card.className = `bg-white rounded-2xl shadow border-2 ${borderColor} p-5 hover:shadow-xl transition duration-300 flex flex-col`;
      card.dataset.schemeId = s._id;
      card.innerHTML = `
        <div class="flex justify-between items-start mb-4">
          <div class="bg-green-100 p-3 rounded-xl text-2xl">🌾</div>
          ${badge}
        </div>
        <h3 class="scheme-name text-lg font-bold text-gray-800 mb-1">${s.name}</h3>
        <p class="text-xs text-gray-400 mb-2">
          📍 ${s.state || "All States"}&nbsp;•&nbsp;${s.category || "General"}${s.ministry ? `&nbsp;•&nbsp;${s.ministry}` : ""}
        </p>
        <p class="scheme-desc text-gray-600 text-sm mb-4 flex-1">
          ${s.description ? (s.description.length > 130 ? s.description.substring(0, 130) + "…" : s.description) : "Government scheme for farmers"}
        </p>
        ${s.benefitAmount ? `<p class="text-green-700 font-semibold text-sm mb-3">💰 Benefit: ₹${Number(s.benefitAmount).toLocaleString("en-IN")}</p>` : ""}
        <button
          onclick="viewDetails('${s._id}')"
          class="w-full border-2 ${btnStyle} py-2.5 rounded-xl font-semibold transition text-sm mt-auto"
        >
          View Details
        </button>
      `;
      list.appendChild(card);
    });

    _cachedSchemes = sorted;
    translateAndApplyCards(sorted, 130);

  } catch (err) {
    console.error("Schemes load error:", err);
    list.innerHTML = `
      <div class="col-span-full text-center py-12">
        <p class="text-red-500 font-semibold">Error loading schemes. Please try again.</p>
      </div>
    `;
  }
}

function filterCategory(category) {
  loadAllSchemes(category);
}

// ------------------ LOAD USER SCHEMES (dashboard — eligible only) ------------------
async function loadSchemes() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Login required ❌");
    return;
  }

  const list = document.getElementById("result");
  if (list) {
    list.innerHTML = `
      <div class="col-span-full text-center py-8">
        <div class="text-4xl mb-3">🌾</div>
        <p class="text-gray-500">Finding eligible schemes for you…</p>
      </div>
    `;
  }

  // Fetch user profile
  const res1 = await fetch(API + "/get-profile", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  const user = await res1.json();

  if (!user || !user.land || !user.income || !user.state) {
    alert("Complete your profile first ❌");
    window.location.href = "profile.html";
    return;
  }

  // Fetch schemes for user's state in one call (server returns state + All-state schemes)
  const res2 = await fetch(`${API}/schemes?state=${encodeURIComponent(user.state)}`);
  const allSchemes = await res2.json();

  if (!list) return;
  list.innerHTML = "";

  // Client-side eligibility filter using the shared isEligible() helper
  const eligible = Array.isArray(allSchemes) ? allSchemes.filter(s => isEligible(user, s) === true) : [];

  if (!eligible.length) {
    list.innerHTML = `
      <div class="col-span-full bg-yellow-50 border border-yellow-200 rounded-2xl p-6 text-center">
        <p class="text-gray-700 font-semibold mb-2">No eligible schemes found for your profile</p>
        <p class="text-gray-600 text-sm">Try updating your profile or explore all schemes</p>
        <button
          onclick="window.location.href='schemes.html'"
          class="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl transition"
        >
          Explore All Schemes
        </button>
      </div>
    `;
    return;
  }

  eligible.forEach(s => {
    const card = document.createElement("div");
    card.className = "bg-gradient-to-br from-green-50 to-white border-2 border-green-200 rounded-2xl p-6 hover:shadow-xl transition cursor-pointer";
    card.dataset.schemeId = s._id;
    card.onclick = () => viewDetails(s._id);

    card.innerHTML = `
      <div class="flex items-start justify-between mb-4">
        <div class="bg-green-100 p-3 rounded-xl text-2xl">🌾</div>
        <div class="bg-green-600 text-white text-xs px-3 py-1 rounded-full font-bold">✓ Eligible</div>
      </div>
      <h3 class="scheme-name text-xl font-bold text-gray-800 mb-1">${s.name}</h3>
      <p class="text-xs text-gray-400 mb-3">📍 ${s.state || "All States"}&nbsp;•&nbsp;${s.category || "General"}</p>
      <p class="scheme-desc text-gray-600 text-sm mb-4">
        ${s.description ? (s.description.length > 100 ? s.description.substring(0, 100) + "…" : s.description) : "Government scheme for farmers"}
      </p>
      ${s.benefitAmount ? `<p class="text-green-700 font-semibold text-sm mb-3">💰 ₹${Number(s.benefitAmount).toLocaleString("en-IN")}</p>` : ""}
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">📍 ${s.ministry || "Government"}</span>
        <span class="text-green-700 font-semibold text-sm">View Details →</span>
      </div>
    `;

    list.appendChild(card);
  });

  _cachedEligibleSchemes = eligible;
  translateAndApplyCards(eligible, 100);
}

// ------------------ VIEW DETAILS ------------------
function viewDetails(id) {
  window.location.href = "scheme-details.html?id=" + id;
}

// 🔥 ------------------ FIXED: EDIT PROFILE ------------------
function editProfile() {
  window.location.href = "profile.html";
}

// ------------------ LOGOUT ------------------
function logout() {
  localStorage.removeItem("user"); // clear login session
  alert("Logged out ✅");
  window.location.href = "login.html";
}

// ------------------ LOAD DETAILS PAGE ------------------
// ------------------ LOAD SCHEME DETAILS ------------------
async function loadSchemeDetails() {

  const params =
    new URLSearchParams(window.location.search);

  const id = params.get("id");

  if (!id) return;

  const res =
    await fetch(API + "/scheme/" + id);

  const s = await res.json();

  if (!s) return;

  // ================= BASIC =================
  document.getElementById("name").textContent =
    s.name || "-";

  document.getElementById("description").textContent =
    s.description || "-";

  document.getElementById("category").textContent =
    s.category || "-";

  document.getElementById("state").textContent =
    s.state || "-";

  document.getElementById("subsidy").textContent =
    s.subsidy || "-";

  document.getElementById("duration").textContent =
    s.duration || "-";

  document.getElementById("ministry").textContent =
    s.ministry || "-";

  // ================= IMAGE =================
  const image =
    document.getElementById("schemeImage");

  if (image) {
    image.src =
      s.image ||
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1400&auto=format&fit=crop";
  }

  // ================= APPLY LINK =================
  const link =
    document.getElementById("applyLink");

  if (link) {
    const isValidUrl = s.applyLink &&
      (s.applyLink.startsWith("http://") || s.applyLink.startsWith("https://"));

    if (isValidUrl) {
      link.href = s.applyLink;
      link.textContent = "Visit Official Website";
    } else {
      link.href = "https://www.myscheme.gov.in/search?q=" + encodeURIComponent(s.name);
      link.textContent = "Find on MyScheme.gov.in";
    }
    link.style.display = "block";
  }

  // ================= YOUTUBE VIDEO =================
  const videoContainer = document.getElementById("videoContainer");

  if (videoContainer) {
    const youtubeSearch = "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(s.name + " government scheme how to apply");

    try {
      const resVideo = await fetch(API + "/youtube-video/" + encodeURIComponent(s.name));
      const videoData = await resVideo.json();

      if (videoData.videoId) {
        videoContainer.innerHTML = `
          <a href="${videoData.watchUrl}" target="_blank" class="relative block w-full h-full group">
            <img
              src="${videoData.thumbnail}"
              alt="${videoData.title}"
              class="w-full h-full object-cover rounded-2xl"
            />
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/40 rounded-2xl group-hover:bg-black/50 transition">
              <div class="bg-red-600 rounded-full p-5 shadow-lg">
                <svg class="w-10 h-10 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
              <span class="text-white font-semibold text-sm bg-black/60 px-4 py-2 rounded-full">Watch on YouTube</span>
            </div>
          </a>`;
      } else {
        videoContainer.innerHTML = `
          <div class="flex flex-col items-center justify-center gap-4 h-full">
            <span class="text-5xl">🎬</span>
            <p class="text-gray-500 font-medium text-center px-4">No video found for this scheme.</p>
            <a href="${youtubeSearch}" target="_blank"
               class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition">
              Search on YouTube
            </a>
          </div>`;
      }
    } catch (err) {
      videoContainer.innerHTML = `
        <div class="flex flex-col items-center justify-center gap-4 h-full">
          <a href="${youtubeSearch}" target="_blank"
             class="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition">
            Search on YouTube
          </a>
        </div>`;
    }
  }

  // ================= BENEFITS =================
  const benefits =
    document.getElementById("benefits");

  if (benefits) {

    benefits.innerHTML = "";

    if (s.benefits && s.benefits.length > 0) {

      s.benefits.forEach(b => {

        benefits.innerHTML += `

          <div class="bg-green-50 border border-green-100 p-5 rounded-2xl">

            <div class="flex items-start gap-3">

              <div class="bg-green-100 p-2 rounded-xl">
                ✅
              </div>

              <p class="text-gray-700 font-medium">
                ${b}
              </p>

            </div>

          </div>
        `;
      });

    }

  }

  // ================= ELIGIBILITY =================
  const eligibility =
    document.getElementById("eligibility");

  if (eligibility) {

    eligibility.innerHTML = "";

    if (s.eligibility && s.eligibility.length > 0) {

      s.eligibility.forEach(e => {

        eligibility.innerHTML += `

          <div class="bg-white border rounded-2xl p-5 flex items-center gap-4">

            <div class="bg-blue-100 text-blue-700 p-3 rounded-xl">
              ✔
            </div>

            <p class="text-gray-700 font-medium">
              ${e}
            </p>

          </div>
        `;
      });

    }

  }

  // ================= DOCUMENTS =================
  const documents =
    document.getElementById("documents");

  if (documents) {

    documents.innerHTML = "";

    if (s.documents && s.documents.length > 0) {

      s.documents.forEach(d => {

        documents.innerHTML += `

          <div class="bg-gray-50 border rounded-2xl p-4 flex items-center gap-3">

            <div class="bg-gray-200 p-2 rounded-lg">
              📄
            </div>

            <p class="font-medium text-gray-700">
              ${d}
            </p>

          </div>
        `;
      });

    }

  }

  // ================= FAQ =================
  const faq =
    document.getElementById("faqList");

  if (faq) {

    faq.innerHTML = "";

    if (s.faqs && s.faqs.length > 0) {

      s.faqs.forEach(f => {

        faq.innerHTML += `

          <div class="border rounded-2xl p-6">

            <h3 class="font-bold text-lg text-gray-800 mb-3">
              ${f.question}
            </h3>

            <p class="text-gray-600">
              ${f.answer}
            </p>

          </div>
        `;
      });

    }

  }

  // Store for re-translation on language change
  _cachedSchemeDetail = s;
  translateAndApplyDetails(s);

}

// ------------------ AUTO LOAD ------------------
if (window.location.pathname.includes("app.html")) {
  const user = localStorage.getItem("user");

  if (user) {
    const box = document.getElementById("profileBox");
    if (box) box.style.display = "block";

    loadProfile();
  }
}

if (window.location.pathname.includes("profile.html")) {
  loadProfileForm();
}

if (window.location.pathname.includes("schemes.html")) {
  // Pre-select category passed from landing page category tiles
  const preCategory = sessionStorage.getItem("schemeCategory");
  if (preCategory) {
    const catEl = document.getElementById("category");
    if (catEl) catEl.value = preCategory;
    sessionStorage.removeItem("schemeCategory");
  }

  loadAllSchemes();

  document.getElementById("state")?.addEventListener("change", loadAllSchemes);
  document.getElementById("category")?.addEventListener("change", loadAllSchemes);
  document.getElementById("cropType")?.addEventListener("input", loadAllSchemes);
  document.getElementById("search")?.addEventListener("input", loadAllSchemes);
}

if (window.location.pathname.includes("scheme-details.html")) {
  loadSchemeDetails();
}

// Re-translate scheme content when user switches language
document.addEventListener('i18n:langchange', function () {
  const path = window.location.pathname;
  if (path.includes('schemes.html') && _cachedSchemes.length > 0) {
    translateAndApplyCards(_cachedSchemes, 130);
  } else if (path.includes('scheme-details.html') && _cachedSchemeDetail) {
    translateAndApplyDetails(_cachedSchemeDetail);
  } else if (path.includes('app.html') && _cachedEligibleSchemes.length > 0) {
    translateAndApplyCards(_cachedEligibleSchemes, 100);
  }
});

// ------------------ ADMIN LOGIN ------------------
async function adminLogin() {
  const email = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;

  try {
    const res = await fetch(API + "/admin-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password: pass })
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("admin", "true");
      localStorage.setItem("adminToken", data.data.token);
      window.location.href = "admin-dashboard.html";
    } else {
      alert(data.message || "Invalid admin credentials ❌");
    }
  } catch (err) {
    console.error("Admin login error:", err);
    alert("Network error. Please try again ❌");
  }
}

// ------------------ ADMIN LOGOUT ------------------
function adminLogout() {
  localStorage.removeItem("admin");
  localStorage.removeItem("adminToken");
  window.location.href = "admin-login.html";
}

// ------------------ ADD SCHEME ------------------
async function addScheme() {

  const videoType =
    document.querySelector(
      'input[name="videoType"]:checked'
    ).value;

  let youtubeVideo = "";

  // ✅ MANUAL VIDEO
  if (videoType === "manual") {

    youtubeVideo =
      document.getElementById(
        "youtubeVideo"
      ).value;
  }

  // ✅ FORM DATA
  const data = {

    name:
      document.getElementById(
        "schemeName"
      ).value,

    state:
      document.getElementById(
        "state"
      ).value,

    category:
      document.getElementById(
        "category"
      ).value,

    cropType:
      document.getElementById(
        "cropType"
      ).value,

    maxLand:
      Number(
        document.getElementById(
          "maxLand"
        ).value
      ),

    maxIncome:
      Number(
        document.getElementById(
          "maxIncome"
        ).value
      ),

    description:
      document.getElementById(
        "description"
      ).value,

    benefits:
      document.getElementById(
        "benefits"
      ).value.split(","),

    documents:
      document.getElementById(
        "documents"
      ).value.split(","),

    youtubeVideo

  };

  // ✅ CHECK EDIT MODE
  const editId =
    localStorage.getItem(
      "editSchemeId"
    );

  let url =
    API + "/add-scheme";

  let method =
    "POST";

  // ✅ UPDATE EXISTING SCHEME
  if (editId) {

    url =
      API + "/update-scheme/" + editId;

    method =
      "PUT";
  }

  // ✅ API CALL
  const adminToken = localStorage.getItem("adminToken");
  const res =
    await fetch(url, {

      method,

      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${adminToken}`
      },

      body:
        JSON.stringify(data)

    });

  const result =
    await res.json();

  alert(result.message);

  // ✅ CLEAR EDIT MODE
  localStorage.removeItem(
    "editSchemeId"
  );

  // ✅ REDIRECT
  window.location.href =
    "admin-dashboard.html";
}

// ================= ADMIN STATS =================
async function loadAdminStats() {
  try {
    const adminToken = localStorage.getItem("adminToken");
    const res = await fetch(API + "/admin-stats", {
      headers: { "Authorization": `Bearer ${adminToken}` }
    });

    const data = await res.json();

    const farmers = document.getElementById("totalFarmers");
    const schemes = document.getElementById("totalSchemes");
    const eligible = document.getElementById("eligibleCount");

    if (farmers) farmers.textContent = data.totalFarmers || 0;
    if (schemes) schemes.textContent = data.totalSchemes || 0;
    if (eligible) eligible.textContent = data.eligibleCount || 0;
  } catch (err) {
    console.log("Admin stats error:", err);
  }
}

// ================= LOAD FARMERS =================
async function loadFarmers() {
  try {
    const adminToken = localStorage.getItem("adminToken");
    const res = await fetch(API + "/farmers", {
      headers: { "Authorization": `Bearer ${adminToken}` }
    });

    const data = await res.json();

    const list = document.getElementById("farmerList");
    if (!list) return;

    list.innerHTML = "";

    data.forEach(f => {
      list.innerHTML += `
        <tr class="border-b">
          <td class="py-4">${f.name || "-"}</td>
          <td class="py-4">${f.state || "-"}</td>
          <td class="py-4">${f.land || 0} acres</td>
          <td class="py-4">₹${f.income || 0}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.log("Farmer load error:", err);
  }
}

// ================= LOAD ADMIN SCHEMES =================
async function loadAdminSchemes() {

  try {

    const res =
      await fetch(API + "/schemes");

    const data =
      await res.json();

    const list =
      document.getElementById(
        "adminSchemeList"
      );

    if (!list) return;

    list.innerHTML = "";

    data.forEach(s => {

      list.innerHTML += `

        <div class="bg-gray-50 border rounded-3xl p-6">

          <div class="flex justify-between items-start">

            <div>

              <h2 class="text-2xl font-bold text-gray-800">
                ${s.name}
              </h2>

              <p class="text-gray-500 mt-2">
                ${s.state || "All India"}
              </p>

            </div>

            <div class="flex gap-3">

              <button
                onclick="editScheme('${s._id}')"
                class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl"
              >
                Edit
              </button>

              <button
                onclick="deleteScheme('${s._id}')"
                class="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      `;

    });

  } catch (err) {

    console.log(
      "Scheme load error:",
      err
    );

  }

}

// ================= LOAD EDIT SCHEME =================
async function loadEditScheme() {

  const id =
    localStorage.getItem(
      "editSchemeId"
    );

  if (!id) return;

  try {

    const res =
      await fetch(
        API + "/scheme/" + id
      );

    const s =
      await res.json();

    // BASIC
    document.getElementById(
      "schemeName"
    ).value =
      s.name || "";

    document.getElementById(
      "state"
    ).value =
      s.state || "";

    document.getElementById(
      "category"
    ).value =
      s.category || "";

    document.getElementById(
      "cropType"
    ).value =
      s.cropType || "";

    document.getElementById(
      "maxLand"
    ).value =
      s.maxLand || "";

    document.getElementById(
      "maxIncome"
    ).value =
      s.maxIncome || "";

    // DESCRIPTION
    document.getElementById(
      "description"
    ).value =
      s.description || "";

    // BENEFITS
    document.getElementById(
      "benefits"
    ).value =
      s.benefits
        ? s.benefits.join(", ")
        : "";

    // DOCUMENTS
    document.getElementById(
      "documents"
    ).value =
      s.documents
        ? s.documents.join(", ")
        : "";

    // APPLY LINK
    const apply =
      document.getElementById(
        "applyLink"
      );

    if (apply) {
      apply.value =
        s.applyLink || "";
    }

    // VIDEO
    const video =
      document.getElementById(
        "youtubeVideo"
      );

    if (video) {
      video.value =
        s.youtubeVideo || "";
    }

  } catch (err) {

    console.log(
      "Edit load error:",
      err
    );

  }

}
// ================= DELETE SCHEME =================
async function deleteScheme(id) {

  const ok =
    confirm("Delete scheme?");

  if (!ok) return;

  try {
    const adminToken = localStorage.getItem("adminToken");
    const res =
      await fetch(
        API + "/delete-scheme/" + id,
        {
          method: "DELETE",
          headers: { "Authorization": `Bearer ${adminToken}` }
        }
      );

    const data =
      await res.json();

    alert(data.message);

    loadAdminSchemes();

  } catch (err) {

    console.log(
      "Delete error:",
      err
    );

  }

}

// ================= EDIT SCHEME =================
function editScheme(id) {

  localStorage.setItem(
    "editSchemeId",
    id
  );

  window.location.href =
    "add-scheme.html";
}
// ================= AUTO LOAD =================
if (
  window.location.pathname.includes(
    "admin-dashboard.html"
  )
) {

  loadAdminStats();

  loadFarmers();

  loadAdminSchemes();

}
// ================= AUTO LOAD EDIT =================
if (
  window.location.pathname.includes(
    "add-scheme.html"
  )
) {

  loadEditScheme();

}