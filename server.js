// Parcours — French learning platform
// Zero-dependency local server: serves the app and saves your progress to data/progress.json
// Run:  node server.js   (or press F5 in VS Code)

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 4321;
const HOST = '127.0.0.1';
const APP_DIR = path.join(__dirname, 'app');
const DATA_DIR = path.join(__dirname, 'data');
const PROGRESS = path.join(DATA_DIR, 'progress.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

fs.mkdirSync(BACKUP_DIR, { recursive: true });

// --auto-stop (used by the desktop launcher): quit 5 minutes after the app window stops pinging
let lastSeen = Date.now();
if (process.argv.includes('--auto-stop')) {
  setInterval(() => { if (Date.now() - lastSeen > 5 * 60 * 1000) { console.log('App closed — stopping.'); process.exit(0); } }, 60 * 1000).unref();
}

function send(res, code, body, type = 'application/json; charset=utf-8') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

// Keep one backup per day (last 14 days) so a bad save never loses your history
function backup() {
  if (!fs.existsSync(PROGRESS)) return;
  const day = new Date().toISOString().slice(0, 10);
  const file = path.join(BACKUP_DIR, `progress-${day}.json`);
  if (!fs.existsSync(file)) fs.copyFileSync(PROGRESS, file);
  const all = fs.readdirSync(BACKUP_DIR).filter(f => f.startsWith('progress-')).sort();
  while (all.length > 14) fs.unlinkSync(path.join(BACKUP_DIR, all.shift()));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Allow the app to save progress when it's opened through VS Code Live Server (Go Live)
  const origin = req.headers.origin || '';
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  if (url.pathname.startsWith('/api/')) lastSeen = Date.now();
  if (url.pathname === '/api/ping') return send(res, 200, '{"ok":true}');

  if (url.pathname === '/api/progress') {
    if (req.method === 'GET') {
      if (!fs.existsSync(PROGRESS)) return send(res, 200, 'null');
      return send(res, 200, fs.readFileSync(PROGRESS, 'utf8'));
    }
    if (req.method === 'PUT' || req.method === 'POST') {
      let body = '';
      req.on('data', c => { body += c; if (body.length > 20e6) req.destroy(); });
      req.on('end', () => {
        try {
          const data = JSON.parse(body);
          backup();
          const tmp = PROGRESS + '.tmp';
          fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
          fs.renameSync(tmp, PROGRESS);
          send(res, 200, JSON.stringify({ ok: true, savedAt: new Date().toISOString() }));
        } catch (e) {
          send(res, 400, JSON.stringify({ ok: false, error: e.message }));
        }
      });
      return;
    }
    return send(res, 405, '{"error":"method not allowed"}');
  }

  // Static files
  let rel = decodeURIComponent(url.pathname);
  if (rel === '/') rel = '/index.html';
  const file = path.normalize(path.join(APP_DIR, rel));
  if (!file.startsWith(APP_DIR)) return send(res, 403, 'Forbidden', 'text/plain');
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, 'Not found', 'text/plain');
    send(res, 200, buf, MIME[path.extname(file)] || 'application/octet-stream');
  });
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') { console.log(`Parcours is already running → http://localhost:${PORT}`); process.exit(0); }
  throw e;
});

server.listen(PORT, HOST, () => {
  console.log(`\n  🇫🇷  Parcours is running →  http://localhost:${PORT}\n`);
  console.log(`  Progress file: ${PROGRESS}`);
  console.log('  Press Ctrl+C to stop.\n');
});
