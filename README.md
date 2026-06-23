# ⚖️ Nyaya AI — Legal Document Analyzer

> **AI-Powered RAG-based Legal Document Analysis System for Indian Users**
>
> Understand FIR, Legal Notices, Court Summons, and Contracts in seconds — in Hindi & English.

---

## 🚀 Quick Start (Localhost)

### Prerequisites
- **Node.js** v18+ (Download: https://nodejs.org)

---

## 📦 Installation & Setup

### Step 1 — Clone / Extract the project
```bash
cd nyaya-ai
```

### Step 2 — Setup Backend
```bash
cd backend
npm install
```

Open `backend/.env` and add your Anthropic API key:
```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=5000
```

Start backend:
```bash
npm run dev
# or
npm start
```

✅ Backend runs on: **http://localhost:5000**

---

### Step 3 — Setup Frontend (New terminal)
```bash
cd frontend
npm install
npm start
```

✅ Frontend runs on: **http://localhost:3000**

---

## 🎯 How to Use

1. Open **http://localhost:3000** in your browser
2. Click **"Analyze Your Document"** or **"शुरू करें"**
3. Upload a legal document (PDF, JPG, PNG) or paste text directly
4. Wait for AI analysis (takes 10–30 seconds)
5. Explore the full analysis dashboard:
   - 📋 Summary & Legal Meaning
   - 🔴 Risk Score Meter
   - ✅ What To Do / ❌ What To Avoid
   - ⏱ Action Timeline
   - 📜 Relevant IPC/CrPC/Constitution References
   - 💬 Chat with your document
   - 🔊 Listen to the summary (Voice)

---

## 🧠 System Architecture

```
┌────────────────────────────────────────────────────┐
│                  NYAYA AI SYSTEM                   │
├──────────────────┬─────────────────────────────────┤
│   FRONTEND       │         BACKEND                 │
│   React.js       │         Node.js + Express       │
│   Framer Motion  │                                 │
│   Tailwind CSS   │  ┌──────────────────────────┐  │
│                  │  │   OCR Service             │  │
│   Upload Zone    │  │   Tesseract.js (Images)   │  │
│   Dashboard      │  │   pdf-parse (PDFs)        │  │
│   Risk Meter     │  └───────────┬──────────────┘  │
│   Law Panel      │              │                  │
│   Chat Panel     │  ┌───────────▼──────────────┐  │
│   Timeline       │  │   RAG Pipeline            │  │
│                  │  │   Legal Knowledge Base    │  │
│                  │  │   IPC + CrPC + Const.     │  │
│                  │  │   Keyword Retrieval       │  │
│                  │  └───────────┬──────────────┘  │
│                  │              │                  │
│                  │  ┌───────────▼──────────────┐  │
│                  │  │   Claude AI (claude-opus) │  │
│                  │  │   Analysis Engine         │  │
│                  │  │   Hindi + English output  │  │
│                  │  └──────────────────────────┘  │
└──────────────────┴─────────────────────────────────┘
```

---

## 📂 Project Structure

```
nyaya-ai/
├── backend/
│   ├── server.js              # Express server entry
│   ├── package.json
│   ├── .env                   # ← ADD API KEY HERE
│   ├── routes/
│   │   ├── analyze.js         # Document analysis endpoint
│   │   ├── chat.js            # Chat with document endpoint
│   │   └── ocr.js             # OCR-only endpoint
│   ├── services/
│   │   ├── legalAnalysis.js   # Claude AI + RAG pipeline
│   │   └── ocrService.js      # Tesseract + PDF parser
│   └── data/
│       └── legalKnowledge.js  # Indian law knowledge base
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js             # Root app with routing
│   │   ├── index.js
│   │   ├── pages/
│   │   │   ├── LandingPage.js # Hero + features page
│   │   │   └── AnalyzerPage.js# Main analysis dashboard
│   │   ├── components/
│   │   │   ├── RiskMeter.js   # SVG gauge component
│   │   │   ├── ChatPanel.js   # Document Q&A chat
│   │   │   ├── LawReferencePanel.js # IPC/CrPC references
│   │   │   ├── TimelineSteps.js     # Action timeline
│   │   │   └── AnalysisSkeleton.js  # Loading state
│   │   └── styles/
│   │       └── globals.css    # Glassmorphism theme
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/analyze` | Upload & analyze document file |
| POST | `/api/analyze/text` | Analyze plain text |
| POST | `/api/chat` | Chat with document (RAG) |
| POST | `/api/ocr` | Extract text only |

### Example: Analyze Text
```bash
curl -X POST http://localhost:5000/api/analyze/text \
  -H "Content-Type: application/json" \
  -d '{"text": "You are hereby directed to appear before...", "language": "en"}'
```

### Example: Upload File
```bash
curl -X POST http://localhost:5000/api/analyze \
  -F "document=@/path/to/legal_notice.pdf" \
  -F "language=en"
```

---

## 🌐 Features

| Feature | Status |
|---------|--------|
| PDF Text Extraction | ✅ |
| Image OCR (English + Hindi) | ✅ |
| Document Type Detection | ✅ |
| AI Legal Analysis (Claude) | ✅ |
| RAG with Indian Laws | ✅ |
| Risk Score Meter | ✅ |
| Fraud Detection | ✅ |
| Hindi Language Support | ✅ |
| Chat with Document | ✅ |
| Voice Read Aloud | ✅ |
| Voice Input | ✅ |
| Action Timeline | ✅ |
| Side-by-Side View | ✅ |
| Dark / Light Mode | ✅ |
| Glassmorphism UI | ✅ |

---

## 📋 Supported Document Types

- 📋 **FIR** (First Information Report)
- ⚖️ **Legal Notice**
- 🏛️ **Court Summons**
- 📝 **Contract / Agreement**
- 🔑 **Bail Application**
- 🏠 **Eviction Notice**

---

## 🏛️ Legal Knowledge Base

The RAG system includes:
- **Indian Penal Code (IPC)** — 15+ key sections (302, 420, 498A, etc.)
- **CrPC** — 10+ sections (FIR, bail, arrest, maintenance)
- **Constitution of India** — Articles 14, 19, 21, 22, 32, 39A, 226
- **Special Laws** — POCSO, DV Act, IT Act, RTI, Consumer Protection, NI Act

---

## ⚙️ Environment Variables

```env
# backend/.env
GROQ_API_KEY=sk-ant-...   # Required: Get from console.anthropic.com
PORT=5000                       # Optional: Default 5000
NODE_ENV=development            # Optional
```

---

## 🆘 Troubleshooting

**Backend won't start?**
- Check Node.js version: `node --version` (needs v18+)
- Verify API key in `.env` file
- Run `npm install` in backend folder

**Frontend won't start?**
- Run `npm install` in frontend folder
- Check port 3000 is free

**OCR taking too long?**
- First run downloads Tesseract language files (wait 30s)
- Large images take longer — try PDF instead

**API errors?**
- Check backend console for errors
- Verify `GROQ_API_KEY` is correct
- Check internet connection

---

## 🆓 Free Legal Aid Resources

- **NALSA Helpline:** 15100
- **Delhi Legal Services:** 1516
- **Website:** nalsa.gov.in
- **District Legal Services Authority:** Available in every district

---

## ⚠️ Disclaimer

This tool is for **informational purposes only** and does not constitute legal advice. Always consult a qualified Advocate (lawyer) for professional legal guidance. For emergencies, contact NALSA at 15100.

---

**Made with ❤️ for every Indian citizen who deserves to understand their legal rights.**

*Nyaya (न्याय) = Justice in Sanskrit*
