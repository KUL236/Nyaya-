# 🚀 Nyaya AI — Hackathon Setup Guide

## ⚡ 5-Minute Setup

---

## Step 1: Get Your API Key (FREE)

1. Go to: **https://console.anthropic.com**
2. Sign up / Log in
3. Click **"API Keys"** → **"Create Key"**
4. Copy the key (starts with `sk-ant-...`)

---

## Step 2: Add API Key

Open the file: `backend/.env`

Change this line:
```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```
To:
```
ANTHROPIC_API_KEY=sk-ant-YOUR_ACTUAL_KEY
```

**Save the file.**

---

## Step 3: Install & Run

### On Windows:
Double-click **`START_WINDOWS.bat`**

That's it! It will install everything and open the browser.

---

### On Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

---

### Manual (VS Code Terminal):

**Terminal 1 — Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm start
```

---

## Step 4: Open App

Browser should auto-open. If not:
👉 **http://localhost:3000**

---

## ✅ Verify It's Working

1. Open http://localhost:5000/api/health
   - Should show: `{"status":"ok"}`
   
2. Open http://localhost:3000
   - Should show the Nyaya AI landing page

---

## 🧪 Testing Without a Real Document

You can paste this sample text to test:

```
LEGAL NOTICE

To,
Mr. Ramesh Kumar
123, Main Street, New Delhi

Subject: Recovery of Outstanding Dues

Dear Sir,

This legal notice is being sent to you on behalf of my client XYZ Company Ltd. 
You are hereby called upon to pay the outstanding amount of Rs. 5,00,000 
(Five Lakhs) within 15 days from receipt of this notice, failing which 
my client shall be constrained to initiate appropriate legal proceedings 
against you under Section 138 of the Negotiable Instruments Act, 1881 
and other applicable laws.

Your urgent attention is requested.

Advocate Sharma
Bar Council No. DL/1234/2020
```

---

## 🐛 Common Issues

| Issue | Fix |
|-------|-----|
| `npm: command not found` | Install Node.js from nodejs.org |
| `EADDRINUSE: port 5000` | Another app using 5000. Change PORT in .env |
| `API error 401` | Wrong API key in backend/.env |
| `CORS error` | Make sure backend is running on port 5000 |
| OCR slow on first run | Normal — downloading language files |
| Frontend blank screen | Check browser console, ensure backend is running |

---

## 📊 Hackathon Demo Script

1. **Show Landing Page** — Hero animation, features list
2. **Click Analyze** — Go to analyzer page
3. **Paste sample text** — Use the sample above
4. **Show Analysis** — Summary, Risk Meter, Law References
5. **Toggle Hindi** — Show language switch  
6. **Open Chat** — Ask "What are my rights?"
7. **Show Side-by-Side** — Original vs simplified
8. **Click Voice** — Read aloud demonstration
9. **Show Timeline** — Action steps

---

## 🏆 Key Talking Points

- **RAG Pipeline**: Pre-loaded with 30+ IPC/CrPC sections, Constitution articles
- **Fraud Detection**: Automatically scans for suspicious patterns
- **Bilingual**: Hindi + English for maximum reach
- **Free Legal Aid**: Always shows NALSA helpline (15100)
- **Zero Signup**: Upload and analyze instantly
- **Voice**: Works with browser's speech synthesis

---

*For questions during hackathon, check README.md for full documentation.*
