import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import { z } from 'zod';
import { hashToken } from '../middleware/auth.js';

const loginSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(200)
});

export function authRoutes(adapter) {
  const router = Router();
  router.post('/login', async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'INVALID_INPUT' });
    try {
      const user = await adapter.findUserByEmail(parsed.data.email.toLowerCase());
      const valid = user && !user.disabled && await bcrypt.compare(parsed.data.password, user.passwordHash);
      if (!valid) return res.status(401).json({ error: 'INVALID_CREDENTIALS' });

      const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '8h', issuer: 'axe-gestao' });
      const decoded = jwt.decode(token);
      await adapter.createSession({
        userId: user.id, tokenHash: hashToken(token),
        expiresAt: new Date(decoded.exp * 1000).toISOString()
      });
      res.cookie('axe_session', token, {
        httpOnly: true, secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict', maxAge: 8 * 60 * 60 * 1000, path: '/'
      });
      return res.json({ user: { id: user.id, role: user.role } });
    } catch (e) {
      if (e.message === 'DATABASE_ADAPTER_NOT_CONFIGURED') return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' });
      return res.status(500).json({ error: 'SERVER_ERROR' });
    }
  });

  router.post('/logout', async (req, res) => {
    const token = req.cookies?.axe_session;
    if (token) {
      try { await adapter.revokeSessionByTokenHash(hashToken(token)); }
      catch { /* clear cookie even if adapter is temporarily unavailable */ }
    }
    res.clearCookie('axe_session', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/' });
    return res.json({ ok: true });
  });
  return router;
}
