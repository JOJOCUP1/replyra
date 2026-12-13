require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;
const OPENAI_KEY = process.env.OPENAI_API_KEY || null;

app.get('/', (req, res) => {
  res.send('Replyra backend is running.');
});

// Mock auth endpoints (keep as-is)
app.post('/api/auth/signup', (req, res) => {
  const { username } = req.body;
  // Very small mock signup; in production replace with real DB logic
  return res.json({ success: true, username, token: 'mock-jwt-token' });
});

app.post('/api/auth/login', (req, res) => {
  const { username } = req.body;
  return res.json({ success: true, username, token: 'mock-jwt-token' });
});

// Message sending endpoint - calls OpenAI if API key present, otherwise returns clear placeholder response
app.post('/api/messages/send', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'No text provided' });

    if (!OPENAI_KEY) {
      // Clear message telling user to set their API key
      const reply = `Replyra (local placeholder): No OpenAI API key found. Set OPENAI_API_KEY in backend/.env to enable real responses.`;
      return res.json({ reply, source: 'placeholder' });
    }

    // Prepare request to OpenAI Chat Completions endpoint
    const payload = {
      model: 'gpt-4o-mini', // change if you prefer another model
      messages: [{ role: 'user', content: text }],
      max_tokens: 500,
    };

    const openaiRes = await axios.post('https://api.openai.com/v1/chat/completions', payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_KEY}`,
      },
      timeout: 30000,
    });

    // extract reply safely
    const reply = openaiRes?.data?.choices?.[0]?.message?.content ||
                  openaiRes?.data?.choices?.[0]?.text ||
                  'No reply from OpenAI';

    return res.json({ reply, source: 'openai' });
  } catch (err) {
    console.error('Error in /api/messages/send', err?.toString?.() || err);
    // graceful fallback to placeholder reply
    const fallback = `Replyra (fallback): Sorry, I couldn't reach OpenAI. See server logs for details.`;
    return res.status(500).json({ reply: fallback, error: err?.toString?.() });
  }
});

app.listen(PORT, () => {
  console.log(`Replyra backend listening on port ${PORT}`);
});
