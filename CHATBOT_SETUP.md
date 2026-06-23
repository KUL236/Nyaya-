# 🤖 Nyaya AI Chatbot - Setup Guide

## What's New: Groq-Powered Bilingual Chatbot

A floating chatbot has been added that:
- **Works on ALL pages** (landing + analyzer)
- **Speaks Hindi AND English** (auto-detects your language)
- **Powered by Groq API** (llama-3.3-70b-versatile model — very fast!)
- **Voice input** support in Hindi and English
- **Document-aware**: after uploading a document, the chatbot knows its content
- **Quick questions** for instant help

---

## How to Run

### Step 1: Start the Backend
```bash
cd backend
npm install
npm start
```

### Step 2: Start the Frontend
```bash
cd frontend
npm install
npm start
```

### Step 3: Open Browser
Visit: http://localhost:3000

Look for the **purple chat bubble** in the bottom-right corner! 💬

---

## Groq API Key
The Groq API key is already embedded in:
- `backend/routes/groqChat.js`
- `backend/.env`

No additional setup needed for the chatbot!

---

## How the Chatbot Works
1. Click the **purple floating button** (bottom-right)
2. Type in **Hindi** (हिंदी में लिखें) or **English** — the bot responds in your language
3. Use the **microphone** 🎤 for voice input
4. After analyzing a document, the chatbot will **know your document** and answer questions about it
5. Use **Quick Questions** for instant help

---

## API Endpoints
- `POST /api/groq-chat` — Main chatbot endpoint
  - Body: `{ message, chatHistory[], documentContext?, language }`
  - Returns: `{ success, reply, timestamp }`

