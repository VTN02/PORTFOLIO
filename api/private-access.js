import {
  buildClearCookie,
  buildSessionCookie,
  getPublicCvList,
  isAuthenticated,
  signSessionToken,
  timingSafeMatch,
} from './_privateAuth.js';

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000;
const attemptsByIp = new Map();

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isLockedOut(ip) {
  const record = attemptsByIp.get(ip);
  if (!record) return false;
  if (Date.now() > record.resetAt) {
    attemptsByIp.delete(ip);
    return false;
  }
  return record.count >= MAX_ATTEMPTS;
}

function recordFailure(ip) {
  const now = Date.now();
  const record = attemptsByIp.get(ip);
  if (!record || now > record.resetAt) {
    attemptsByIp.set(ip, { count: 1, resetAt: now + LOCKOUT_MS });
    return;
  }
  record.count += 1;
}

function clearFailures(ip) {
  attemptsByIp.delete(ip);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private');

  if (req.method === 'GET') {
    const authed = isAuthenticated(req);
    return res.status(200).json({
      authenticated: authed,
      cvs: authed ? getPublicCvList() : [],
    });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', buildClearCookie(req));
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const expectedKey = process.env.PRIVATE_ACCESS_KEY;
  if (!expectedKey) {
    return res.status(503).json({ error: 'Access service is not configured.' });
  }

  const ip = getClientIp(req);
  if (isLockedOut(ip)) {
    return res.status(429).json({ error: 'Too many attempts. Try again later.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid request.' });
    }
  }

  const passkey = typeof body?.passkey === 'string' ? body.passkey.trim() : '';
  if (!passkey || !timingSafeMatch(passkey, expectedKey)) {
    recordFailure(ip);
    return res.status(401).json({ error: 'Access denied.' });
  }

  clearFailures(ip);
  const token = signSessionToken();
  res.setHeader('Set-Cookie', buildSessionCookie(req, token));
  return res.status(200).json({
    ok: true,
    cvs: getPublicCvList(),
  });
}
