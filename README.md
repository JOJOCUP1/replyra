# Replyra Boilerplate (minimal)

What you get:
- backend: Express server with `/api/messages/send` endpoint (mock OpenAI reply).
- frontend: Vite + React demo with ChatBox calling the backend.

## Run locally

### Backend
```bash
cd backend
npm install
# copy .env.example to .env and set keys
node index.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# open http://localhost:5173
```

Notes:
- Replace the mock OpenAI call in `backend/index.js` with a real request and set `OPENAI_API_KEY` in `.env`.
- This is a starter template to speed up development. Add auth, DB models, and social API integrations next.
