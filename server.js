const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const DATA_DIR = path.join(__dirname, 'data');
const NOTIFICATIONS_FILE = path.join(DATA_DIR, 'notifications.json');
const sessions = new Map();
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon'
};

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(NOTIFICATIONS_FILE)) fs.writeFileSync(NOTIFICATIONS_FILE, '[]');

function sendJson(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(data));
}

function readNotifications() {
  try {
    const data = JSON.parse(fs.readFileSync(NOTIFICATIONS_FILE, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeNotifications(notifications) {
  fs.writeFileSync(NOTIFICATIONS_FILE, JSON.stringify(notifications.slice(0, 500), null, 2));
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 20_000) {
        reject(new Error('Request body too large'));
        request.destroy();
      }
    });
    request.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); } catch { reject(new Error('Invalid JSON')); }
    });
    request.on('error', reject);
  });
}

function isAdmin(request) {
  const token = request.headers.authorization?.replace(/^Bearer\s+/i, '');
  const expiry = token && sessions.get(token);
  if (!expiry || expiry < Date.now()) {
    if (token) sessions.delete(token);
    return false;
  }
  return true;
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  try {
    if (url.pathname === '/api/admin/login' && request.method === 'POST') {
      if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
        return sendJson(response, 503, { error: 'Admin credentials are not configured on the server.' });
      }
      const body = await readBody(request);
      if (body.username !== ADMIN_USERNAME || body.password !== ADMIN_PASSWORD) {
        return sendJson(response, 401, { error: 'Invalid username or password.' });
      }
      const token = crypto.randomBytes(32).toString('hex');
      sessions.set(token, Date.now() + 12 * 60 * 60 * 1000);
      return sendJson(response, 200, { token });
    }

    if (url.pathname === '/api/notifications' && request.method === 'POST') {
      const body = await readBody(request);
      if (!['booking', 'registration'].includes(body.type) || !Number.isInteger(Number(body.stationId)) || !Number.isInteger(Number(body.slotNumber)) || !['motorcycle', 'car'].includes(body.vehicle)) {
        return sendJson(response, 400, { error: 'Invalid notification.' });
      }
      const notification = {
        id: crypto.randomUUID(),
        type: body.type,
        stationId: Number(body.stationId),
        stationName: String(body.stationName || 'Trạm sạc').slice(0, 160),
        vehicle: body.vehicle,
        slotNumber: Number(body.slotNumber),
        ...(body.type === 'booking' && body.bookingAt ? { bookingAt: String(body.bookingAt).slice(0, 40) } : {}),
        createdAt: new Date().toISOString()
      };
      const notifications = readNotifications();
      notifications.unshift(notification);
      writeNotifications(notifications);
      return sendJson(response, 201, { ok: true });
    }

    if (url.pathname === '/api/notifications' && (request.method === 'GET' || request.method === 'DELETE')) {
      if (!isAdmin(request)) return sendJson(response, 401, { error: 'Admin authentication required.' });
      if (request.method === 'DELETE') {
        writeNotifications([]);
        return sendJson(response, 200, { ok: true });
      }
      return sendJson(response, 200, readNotifications());
    }

    if (url.pathname.startsWith('/api/')) return sendJson(response, 404, { error: 'API route not found.' });
    if (request.method !== 'GET' && request.method !== 'HEAD') return sendJson(response, 405, { error: 'Method not allowed.' });

    const requestedPath = decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname);
    const filePath = path.resolve(__dirname, `.${requestedPath}`);
    if (!filePath.startsWith(`${__dirname}${path.sep}`)) return sendJson(response, 403, { error: 'Forbidden.' });
    fs.readFile(filePath, (error, content) => {
      if (error) return sendJson(response, 404, { error: 'Not found.' });
      response.writeHead(200, { 'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream' });
      response.end(request.method === 'HEAD' ? undefined : content);
    });
  } catch (error) {
    if (!response.headersSent) sendJson(response, 400, { error: error.message || 'Bad request.' });
  }
});

server.listen(PORT, () => console.log(`Tram Sac Xanh server listening on port ${PORT}`));
