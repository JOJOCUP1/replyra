require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

/**
 * Simple mock auth endpoints (no DB) - replace with real DB logic later
 */
app.post('/api/auth/signup', (req, res) => {
  const { email } = req.body;
  // In real app: validate, hash password, save to DB
  return res.json({ ok: true, message: 'signup mocked', email });
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  // In real app: verify credentials and return JWT
  return res.json({ ok: true, token: 'mock-jwt-token', email });
});

/**
 * Main chat endpoint - sends prompt to OpenAI (placeholder)
 */
app.post('/api/messages/send', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'text required' });

    // Example OpenAI call (commented). To use, set OPENAI_API_KEY in .env and uncomment.
    /*
    const openaiRes = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: text }],
    }, {
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
    });
    const reply = openaiRes.data.choices?.[0]?.message?.content || 'No reply';
    */

    // Mock reply for starter
    const reply = `Replyra (mock): I received your message: "${text}" — replace with real OpenAI call.`;

    return res.json({ ok: true, reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
});

app.get('/', (req, res) => res.send('Replyra backend running'));

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
