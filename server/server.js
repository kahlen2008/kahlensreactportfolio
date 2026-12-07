// Node.js API for my portfolio, hosted on Render.
// The React site stays on GitHub Pages and calls these routes with fetch():
//
//   GET  /api/health   is the server awake? (Render also uses this for health checks)
//   GET  /api/stats    how many messages have been sent and how long the server has been up
//   POST /api/contact  the Contact page form: checks the fields and saves the message with fs
//
// Run it locally:  npm install, then npm start  (reads PORT from .env)

require('dotenv').config();
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = process.env.PORT || 4000;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,https://kahlen2008.github.io')
  .split(',')
  .map((origin) => origin.trim());
const DATA_FILE = path.join(__dirname, 'data', 'messages.json');
const MAX_BODY = 10 * 1024; // 10 KB is plenty for a contact message
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const startedAt = new Date();

// ---------- Helpers ----------

function sendJson(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
}

// Lets only my own site call the API from the browser (CORS)
function setCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
}

// Reads the request body as JSON, refusing anything too large
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > MAX_BODY) {
        reject(Object.assign(new Error('Message is too long'), { status: 413 }));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        reject(Object.assign(new Error('Body must be valid JSON'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

// Same rules as the form in the React app, checked again on the server
function validateMessage(body) {
  const clean = {
    name: String(body.name ?? '').trim(),
    email: String(body.email ?? '').trim(),
    message: String(body.message ?? '').trim(),
  };
  const errors = {};
  if (!clean.name) errors.name = 'Please enter your full name.';
  else if (clean.name.length > 100) errors.name = 'Name must be 100 characters or less.';
  if (!clean.email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(clean.email)) errors.email = 'Please enter a valid email address.';
  if (!clean.message) errors.message = 'Please share a few details about your enquiry.';
  else if (clean.message.length > 2000) errors.message = 'Message must be 2000 characters or less.';
  return { clean, errors };
}

async function loadMessages() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return []; // no messages yet
    throw err;
  }
}

async function saveMessages(messages) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2) + '\n');
}

// A tiny limit so nobody can flood the form: 5 messages per IP per 10 minutes
const recentByIp = new Map();
function tooManyRequests(ip) {
  const now = Date.now();
  const recent = (recentByIp.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return true;
  recentByIp.set(ip, [...recent, now]);
  return false;
}

// ---------- Routes ----------

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  console.log(`${new Date().toISOString()} ${req.method} ${pathname}`);
  setCors(req, res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  try {
    if (req.method === 'GET' && pathname === '/') {
      return sendJson(res, 200, {
        name: "Kahlen's portfolio API",
        routes: ['GET /api/health', 'GET /api/stats', 'POST /api/contact'],
      });
    }

    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { status: 'ok', time: new Date().toISOString() });
    }

    if (req.method === 'GET' && pathname === '/api/stats') {
      const messages = await loadMessages();
      return sendJson(res, 200, {
        messagesReceived: messages.length,
        startedAt: startedAt.toISOString(),
        uptimeSeconds: Math.round(process.uptime()),
        node: process.version,
      });
    }

    if (req.method === 'POST' && pathname === '/api/contact') {
      // Render puts the visitor's real IP first in x-forwarded-for
      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
      if (tooManyRequests(ip)) {
        return sendJson(res, 429, { error: 'Too many messages. Please try again in a few minutes.' });
      }

      const { clean, errors } = validateMessage(await readJsonBody(req));
      if (Object.keys(errors).length) return sendJson(res, 400, { error: 'Please fix the form.', errors });

      const messages = await loadMessages();
      const saved = { id: messages.length + 1, ...clean, receivedAt: new Date().toISOString() };
      messages.push(saved);
      await saveMessages(messages);
      // Shows up in Render's Logs tab, which is where I read new messages
      console.log(`New message #${saved.id} from ${saved.name} <${saved.email}>:\n${saved.message}`);

      return sendJson(res, 201, { ok: true, id: saved.id, name: saved.name, receivedAt: saved.receivedAt });
    }

    sendJson(res, 404, { error: 'Not found', path: pathname });
  } catch (err) {
    console.error(err);
    sendJson(res, err.status || 500, { error: err.status ? err.message : 'Something went wrong on the server' });
  }
});

server.listen(PORT, () => {
  console.log(`Portfolio API running on http://localhost:${PORT}`);
  console.log(`Allowed origins: ${ALLOWED_ORIGINS.join(', ')}`);
});
