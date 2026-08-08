import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SYSTEM_PROMPT, extractJson, validateQuest } from '../src/lib/quest.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 20;
const requestLog = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX;
}

function sanitizeStringArray(arr, maxItems, maxLen) {
  if (!Array.isArray(arr)) return [];
  return arr.filter((x) => typeof x === 'string').slice(0, maxItems).map((x) => x.slice(0, maxLen));
}

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid request body.' });
  }
  next(err);
});

app.post('/api/generate-quest', async (req, res) => {
  if (!ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: 'Quest generator is not configured on the server.' });
  }
  if (isRateLimited(req.ip)) {
    return res.status(429).json({ error: 'Too many quest requests. Please try again in a bit.' });
  }

  const body = req.body || {};
  const child = body.child || {};
  const prompt = {
    child: {
      name: typeof child.name === 'string' ? child.name.slice(0, 40) : 'Explorer',
      age: Number.isFinite(Number(child.age)) ? Number(child.age) : 5,
      interests: sanitizeStringArray(child.interests, 8, 30),
      reading_ability: typeof child.reading_ability === 'string' ? child.reading_ability.slice(0, 60) : 'Sounding out simple words',
      skill_focus: sanitizeStringArray(child.skill_focus, 8, 30),
    },
    siblings_joining: Boolean(body.siblings_joining),
    materials_available_at_home: sanitizeStringArray(body.materials_available_at_home, 15, 30),
    situation: typeof body.situation === 'string' ? body.situation.slice(0, 60) : 'I need 20 minutes',
    situation_hint: typeof body.situation_hint === 'string' ? body.situation_hint.slice(0, 60) : '',
    target_minutes: Number.isFinite(Number(body.target_minutes)) ? Number(body.target_minutes) : 20,
  };

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1400,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: JSON.stringify(prompt) }],
      }),
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error('Anthropic API error', response.status, detail);
      return res.status(502).json({ error: `Quest service returned ${response.status}.` });
    }
    const message = await response.json();
    const text = (message.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n');
    const quest = validateQuest(extractJson(text));
    res.json(quest);
  } catch (error) {
    console.error('Quest generation failed', error);
    res.status(502).json({ error: 'Could not generate a quest right now.' });
  }
});

const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(distDir));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distDir, 'index.html'), (err) => { if (err) next(); });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

app.use((err, req, res, _next) => {
  console.error('Unhandled server error', err);
  res.status(500).json({ error: 'Something went wrong.' });
});

app.listen(PORT, () => {
  console.log(`WonderQuest server listening on port ${PORT}`);
});
