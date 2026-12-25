import fs from 'node:fs';
import path from 'node:path';
import { isAuthenticated, PRIVATE_CVS } from './_privateAuth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: 'Unauthorized.' });
  }

  const cvId = typeof req.query?.cv === 'string' ? req.query.cv.trim().toLowerCase() : '';
  const mode = req.query?.mode === 'view' ? 'inline' : 'attachment';
  const entry = PRIVATE_CVS.find((item) => item.id === cvId);

  if (!entry) {
    return res.status(404).json({ error: 'Requested file not found.' });
  }

  const filePath = path.join(process.cwd(), 'private', 'cvs', entry.filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File unavailable.' });
  }

  const data = fs.readFileSync(filePath);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `${mode}; filename="${entry.filename}"`);
  res.setHeader('Content-Length', String(data.length));
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(200).send(data);
}
