# EchoRAG AI - Hugging Face-Style AI Text & Voice Chatbot

A production-ready, beautiful, and fully responsive AI Text and Voice Chatbot inspired by Hugging Face Chat.

## Features

- **Responsive Modern Design**: Sleek dark theme (`bg-zinc-950`, `bg-zinc-900`, `border-zinc-800`, `text-white`) with custom scrollbars, animations, and transitions.
- **Text Chat & Speech Integration**:
  - **Speech-to-Text**: Dictate messages using the Web Speech API (Microphone button in input field).
  - **Text-to-Speech**: Speech synthesis using the Web SpeechSynthesis API with clean narrations and individual message play controls.
- **Robust State Management**: Chat history stored in `localStorage` with features like creating, deleting, and clearing conversations.
- **Typing Indicators & Loading States**: Feedback animations during chat generation.
- **FastAPI Backend**: Python 3.12, Uvicorn, Pydantic validation, and CORS middleware enabled.
- **Groq API**: Powered by Groq's high-speed `llama-3.3-70b-versatile` model.

---

## Folder Structure

```text
project-root/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── ChatInput.tsx
│   │   │   ├── MessageBubble.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── TypingIndicator.tsx
│   │   │   └── Loader.tsx
│   │   ├── hooks/
│   │   │   ├── useChat.ts
│   │   │   └── useVoice.ts
│   │   ├── services/
│   │   │   └── api.ts
│   │   └── types/
│   │       └── chat.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.local
└── backend/
    ├── app/
    │   ├── core/
    │   │   └── config.py
    │   ├── routes/
    │   │   └── chat.py
    │   ├── schemas/
    │   │   └── chat_schema.py
    │   ├── services/
    │   │   └── groq_service.py
    │   └── main.py
    ├── requirements.txt
    └── .env
```

---

## Environment Setup

### Backend (.env)

Create `backend/.env`:
```env
GROQ_API_KEY=your_groq_api_key
MODEL_NAME=llama-3.3-70b-versatile
PORT=8000
```

### Frontend (.env.local)

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Run Commands (Local Development)

### 1. Run the Backend

Navigate to `backend` folder and follow these steps:

#### Windows (PowerShell)
```powershell
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

#### macOS / Linux
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The backend API documentation will be available at: `http://localhost:8000/docs`.

### 2. Run the Frontend

Navigate to `frontend` folder and run:
```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Deployment Guide

### Frontend Deployment (Vercel)

1. Commit your codebase to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click **Add New** > **Project**.
3. Import your GitHub repository.
4. Set the **Root Directory** to `frontend`.
5. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_API_URL` = (Your deployed backend API URL, e.g., `https://your-backend.railway.app`)
6. Click **Deploy**.

### Backend Deployment (Railway or Render)

#### Railway Deployment
1. Log in to [Railway](https://railway.app/).
2. Click **New Project** > **Deploy from GitHub repo**.
3. Select your repository.
4. Set the root directory/root build configurations to point to `backend`.
5. Under variables, add:
   - `GROQ_API_KEY` = `your_actual_groq_api_key`
   - `MODEL_NAME` = `llama-3.3-70b-versatile`
   - `PORT` = `8000`
6. Under settings, configure the start command to:
   `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
7. Click **Deploy**.

#### Render Deployment
1. Log in to [Render](https://render.com/).
2. Create a new **Web Service**.
3. Connect your GitHub repository.
4. Set:
   - **Environment**: `Python`
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. In **Environment Variables**, add:
   - `GROQ_API_KEY` = `your_actual_groq_api_key`
   - `MODEL_NAME` = `llama-3.3-70b-versatile`
6. Click **Deploy**.
