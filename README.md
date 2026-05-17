# AgriScheme — Farmer Government Schemes Platform

A web platform that helps Indian farmers discover and apply for government schemes, with multilingual support, an AI chatbot, and a nearby Setu/CSC centre locator.

---

## Prerequisites

Make sure these are installed on the target device before starting:

| Tool | Minimum Version | Download |
|------|-----------------|----------|
| Node.js | 16.x or higher | https://nodejs.org |
| MongoDB | 4.4 or higher | https://www.mongodb.com/try/download/community |
| npm | comes with Node.js | — |

Verify your installation:
```bash
node --version
npm --version
mongod --version
```

---

## Setup Steps

### 1. Copy or clone the project

If you're transferring via USB/zip, extract the folder on the new device. If using Git:
```bash
git clone <your-repo-url>
cd farmer-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the `.env` file

Create a file named `.env` in the project root (same folder as `index.js`) and paste the following, filling in your own values:

```env
# Server
NODE_ENV=development
PORT=5000

# MongoDB — change only if you're using a remote/Atlas DB
MONGODB_URI=mongodb://localhost:27017/farmer-app

# JWT — use any long random string (keep secret)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_EXPIRE=24h
JWT_REFRESH_EXPIRE=7d

# Email (Gmail SMTP) — needed for OTP login
# To get an App Password: Google Account → Security → 2-Step Verification → App Passwords
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=your-16-char-app-password

# AI Chatbot + Scheme Translation (Groq — free tier, 14,400 req/day)
# Get key at: https://console.groq.com
GROQ_API_KEY=your-groq-api-key

# Google Maps + Places API (for Setu/CSC locator)
# Enable: Maps JavaScript API + Places API at https://console.cloud.google.com
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# YouTube API (for scheme tutorial videos)
# Get key at: https://console.cloud.google.com → YouTube Data API v3
YOUTUBE_API_KEY=your-youtube-api-key

# Mandi / Market Prices (data.gov.in — free)
# Register at https://data.gov.in to get a key, or leave as-is for demo key
DATA_GOV_API_KEY=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b

# Admin account (auto-created on first startup)
ADMIN_EMAIL=admin@agrischeme.com
ADMIN_PASSWORD=Admin@123

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=http://localhost:5000

# Logging
LOG_LEVEL=info
LOG_FILE_PATH=logs/app.log

# Optional — only needed if you use Cloudinary for image uploads
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Optional — SMS notifications via MSG91
MSG91_AUTH_KEY=your-msg91-auth-key
MSG91_SENDER_ID=AGRSCH
MSG91_TEMPLATE_ID=your-template-id
```

> **Required to get the app working:** `MONGODB_URI`, `JWT_SECRET`, `GROQ_API_KEY`
>
> **Required for full features:**
> - `EMAIL_USER` + `EMAIL_PASSWORD` — OTP login via email
> - `GOOGLE_MAPS_API_KEY` — Setu/CSC locator map
> - `YOUTUBE_API_KEY` — scheme tutorial videos

### 4. Start MongoDB

**macOS / Linux:**
```bash
mongod
```
Or if installed as a service:
```bash
brew services start mongodb-community   # macOS with Homebrew
sudo systemctl start mongod             # Linux
```

**Windows:**
```bash
net start MongoDB
```

Or open **MongoDB Compass** and connect to `mongodb://localhost:27017`.

### 5. Seed the scheme data

On first run the server auto-seeds schemes from `updated_data.csv`. You can also run it manually:
```bash
npm run import-schemes
```

This only inserts schemes if the database is empty — safe to run multiple times.

### 6. Start the server

**Development (auto-restarts on file changes):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

You should see:
```
MongoDB Connected
AgriScheme server running on port 5000
```

### 7. Open the app

Open your browser and go to:
```
http://localhost:5000
```

---

## Admin Access

An admin account is auto-created on startup using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from your `.env`.

- Admin login page: `http://localhost:5000/admin-login.html`
- Admin dashboard: `http://localhost:5000/admin-dashboard.html`

Default credentials (change these in `.env` before deploying):
- Email: `admin@agrischeme.com`
- Password: `Admin@123`

---

## Project Structure

```
farmer-app/
├── index.js                  # Express server + all API routes
├── package.json
├── .env                      # Your environment variables (never commit this)
├── updated_data.csv          # Scheme seed data (808+ schemes)
├── importSchemes.js          # CSV import script
│
├── backend/
│   ├── middleware/
│   │   ├── auth.js           # JWT protect + authorize
│   │   ├── errorHandler.js   # asyncHandler + global error handler
│   │   └── rateLimiter.js    # Auth/OTP/search rate limits
│   ├── models/
│   │   ├── User.js           # Farmer + admin accounts
│   │   ├── Scheme.js         # Government schemes
│   │   ├── Application.js    # Scheme applications
│   │   └── OtpToken.js       # Email OTP tokens
│   └── services/
│       ├── emailService.js   # Nodemailer OTP + notifications
│       ├── priceService.js   # Mandi price fetcher (data.gov.in)
│       ├── schemeSyncService.js  # Auto-seed from CSV
│       └── recommendationService.js
│
└── public/                   # Frontend (served as static files)
    ├── index.html            # Landing page
    ├── app.html              # Farmer dashboard
    ├── schemes.html          # Browse all schemes
    ├── scheme-details.html   # Single scheme detail
    ├── setu.html             # Nearby Setu/CSC locator (Google Maps)
    ├── profile.html          # Farmer profile
    ├── login.html / signup.html
    ├── admin-dashboard.html / admin-login.html
    ├── script.js             # Main JS (schemes, dashboard, translation)
    ├── i18n.js               # 6-language engine (EN/HI/MR/PA/TA/TE)
    ├── chatbot.js            # AI chatbot (Groq)
    └── style.css
```

---

## Features

- **808+ government schemes** seeded from CSV on first start
- **Personalized recommendations** based on farmer profile (state, crop, income, land)
- **6 languages** — English, Hindi, Marathi, Punjabi, Tamil, Telugu; scheme content auto-translated via Groq AI
- **AI chatbot** powered by Groq (llama-3.3-70b-versatile)
- **Setu / CSC locator** — uses GPS + Google Places API to show nearest Common Service Centres on an interactive map
- **Email OTP login** — passwordless login via Gmail SMTP
- **Mandi prices** — live crop market prices from data.gov.in
- **YouTube tutorials** — scheme-related video links
- **Admin panel** — add/edit/delete schemes, manage users, view applications
- **PWA-ready** — installable on mobile via manifest + service worker

---

## API Keys — Where to Get Them

| Key | Where to get | Free tier |
|-----|-------------|-----------|
| `GROQ_API_KEY` | https://console.groq.com | 14,400 req/day |
| `GOOGLE_MAPS_API_KEY` | https://console.cloud.google.com → Enable **Maps JavaScript API** + **Places API** | $200/month credit |
| `YOUTUBE_API_KEY` | https://console.cloud.google.com → Enable **YouTube Data API v3** | 10,000 units/day |
| `EMAIL_PASSWORD` | Google Account → Security → App Passwords (needs 2FA enabled) | Free |
| `DATA_GOV_API_KEY` | https://data.gov.in/user/register | Free |

---

## Common Issues

**MongoDB not connecting**
- Make sure `mongod` is running before starting the server
- Check the `MONGODB_URI` in `.env` matches where MongoDB is listening

**OTP emails not sending**
- Gmail requires an **App Password**, not your regular Gmail password
- Enable 2-Step Verification on your Google account first, then create an App Password

**Setu map not loading**
- Make sure **Maps JavaScript API** and **Places API** are both enabled in Google Cloud Console for your key
- Check that the key has no API restrictions, or add `http://localhost:5000` to the allowed referrers

**Port already in use**
```bash
# Find and kill what's using port 5000
lsof -ti:5000 | xargs kill -9   # macOS/Linux
netstat -ano | findstr :5000     # Windows (note the PID, then: taskkill /PID <pid> /F)
```

**Scheme data missing after restart**
- The auto-seed only runs if the `schemes` collection is empty. If you dropped the DB, restart the server or run `npm run import-schemes`.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the server (production) |
| `npm run dev` | Start with nodemon (auto-restart on changes) |
| `npm run import-schemes` | Manually seed schemes from `updated_data.csv` |
| `npm test` | Run Jest test suite |
