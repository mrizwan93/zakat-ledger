import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import { readFile } from 'node:fs/promises';
import { join, normalize, extname, sep } from 'node:path';

const PORT = Number(process.env.PORT) || 3000;
const ROOT = join(import.meta.dirname, 'public');
const db = new DatabaseSync(process.env.ZAKAT_DB || join(import.meta.dirname, 'zakat.db'));
db.exec(`PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS docs (key TEXT PRIMARY KEY, data TEXT NOT NULL, rev INTEGER NOT NULL)`);

const KEY = /^(settings|year:\d{4})$/;
const MAX_BODY = 5_000_000;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
// Defence in depth: only our own scripts run, only the rate APIs are reachable, and no other site can frame the app.
const SECURITY_HEADERS = {
  'content-security-policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
    + "connect-src 'self' https://cdn.jsdelivr.net https://*.currency-api.pages.dev https://data-api.binance.vision https://api.frankfurter.dev; "
    + "frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
};

const send = (res, code, body) => {
  res.writeHead(code, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
};

const readBody = req => new Promise((resolve, reject) => {
  let size = 0; const chunks = [];
  req.on('data', c => {
    size += c.length;
    if (size > MAX_BODY) { reject(new Error('body too large')); req.destroy(); }
    else chunks.push(c);
  });
  req.on('end', () => resolve(Buffer.concat(chunks).toString()));
  req.on('error', reject);
});

async function api(req, res, path) {
  if (path === '/api/docs' && req.method === 'GET') {
    const rows = db.prepare('SELECT key, data, rev FROM docs').all();
    return send(res, 200, rows.map(r => ({ key: r.key, rev: r.rev, data: JSON.parse(r.data) })));
  }
  const key = decodeURIComponent(path.slice('/api/docs/'.length));
  if (!path.startsWith('/api/docs/') || !KEY.test(key)) return send(res, 404, { error: 'not found' });

  if (req.method === 'PUT') {
    let body;
    try { body = JSON.parse(await readBody(req)); } catch { return send(res, 400, { error: 'bad json' }); }
    if (typeof body?.data !== 'object' || body.data === null || !Number.isInteger(body.rev)) {
      return send(res, 400, { error: 'expected {data, rev}' });
    }
    const cur = db.prepare('SELECT rev FROM docs WHERE key = ?').get(key);
    const curRev = cur ? cur.rev : 0;
    if (body.rev !== curRev) return send(res, 409, { error: 'stale revision, reload', rev: curRev });
    db.prepare('INSERT INTO docs (key, data, rev) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET data = excluded.data, rev = excluded.rev')
      .run(key, JSON.stringify(body.data), curRev + 1);
    return send(res, 200, { rev: curRev + 1 });
  }
  if (req.method === 'DELETE') {
    db.prepare('DELETE FROM docs WHERE key = ?').run(key);
    return send(res, 200, { ok: true });
  }
  send(res, 405, { error: 'method not allowed' });
}

async function serveStatic(res, path) {
  const file = normalize(join(ROOT, path === '/' ? 'index.html' : path));
  if (!file.startsWith(ROOT + sep)) return send(res, 403, { error: 'forbidden' });
  try {
    const buf = await readFile(file);
    // no-cache: the browser revalidates, so an updated app.js is picked up without a hard refresh.
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
    res.end(buf);
  } catch { send(res, 404, { error: 'not found' }); }
}

http.createServer(async (req, res) => {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.setHeader(k, v);
  // Reject foreign Host headers (DNS-rebinding protection for local financial data).
  if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || '')) return send(res, 421, { error: 'bad host' });
  const path = new URL(req.url, 'http://x').pathname;
  try {
    if (path.startsWith('/api/')) await api(req, res, path);
    else await serveStatic(res, path);
  } catch (e) {
    if (!res.headersSent) send(res, 500, { error: e.message });
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Zakat app: http://127.0.0.1:${PORT}`));
