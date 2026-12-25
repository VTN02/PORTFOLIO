import crypto from 'node:crypto';

export const COOKIE_NAME = 'vtn_pa';
export const SESSION_TTL_SECONDS = 60 * 30; // 30 minutes

export const PRIVATE_CVS = [
  {
    id: 'mobile',
    label: 'Mobile Developer CV',
    filename: 'Vithusan_Vijayakumar_CV_Mobile.pdf',
    description: 'Flutter, Dart, offline-first mobile architecture & Android apps',
  },
  {
    id: 'backend',
    label: 'Backend Developer CV',
    filename: 'Vithusan_Vijayakumar_CV_Backend.pdf',
    description: 'APIs, databases, Spring Boot, .NET, Node.js, Supabase & cloud',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Developer CV',
    filename: 'Vithusan_Vijayakumar_CV_FullStack.pdf',
    description: 'End-to-end web, mobile, e-commerce & AI-powered systems',
  },
];

function getSigningSecret() {
  return process.env.PRIVATE_TOKEN_SECRET || process.env.PRIVATE_ACCESS_KEY || '';
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

export function timingSafeMatch(input, expected) {
  if (!expected || typeof input !== 'string') return false;
  const a = sha256(input);
  const b = sha256(expected);
  return crypto.timingSafeEqual(a, b);
}

export function signSessionToken() {
  const secret = getSigningSecret();
  if (!secret) return null;
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = Buffer.from(JSON.stringify({ exp, n: nonce })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  const secret = getSigningSecret();
  if (!secret || !token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded?.exp || typeof decoded.exp !== 'number') return false;
    return decoded.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function parseCookie(req, name) {
  const raw = req.headers?.cookie || '';
  if (!raw) return null;
  for (const pair of raw.split(';')) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return null;
}

export function isAuthenticated(req) {
  const token = parseCookie(req, COOKIE_NAME);
  return verifySessionToken(token);
}

function isSecureRequest(req) {
  const proto = req.headers?.['x-forwarded-proto'];
  if (proto) return proto.split(',')[0].trim() === 'https';
  return process.env.NODE_ENV === 'production';
}

export function buildSessionCookie(req, token) {
  const secure = isSecureRequest(req) ? '; Secure' : '';
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function buildClearCookie(req) {
  const secure = isSecureRequest(req) ? '; Secure' : '';
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

export function getPublicCvList() {
  return PRIVATE_CVS.map(({ id, label, filename, description }) => ({
    id,
    label,
    filename,
    description,
  }));
}
