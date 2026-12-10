import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';

export const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

export function requireAuth(adapter) {
  return async (req, res, next) => {
    const token = req.cookies?.axe_session;
    if (!token) return res.status(401).json({ error: 'UNAUTHENTICATED' });
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'axe-gestao' });
      const session = await adapter.findSessionByTokenHash(hashToken(token));
      if (!session || session.revoked || new Date(session.expiresAt) <= new Date()) {
        return res.status(401).json({ error: 'SESSION_EXPIRED' });
      }
      const user = await adapter.findUserById(payload.sub);
      if (!user || user.disabled || user.role !== payload.role) {
        return res.status(401).json({ error: 'UNAUTHENTICATED' });
      }
      req.user = { id: user.id, role: user.role };
      return next();
    } catch {
      return res.status(401).json({ error: 'UNAUTHENTICATED' });
    }
  };
}

export function requireRole(role) {
  return (req, res, next) => req.user?.role === role
    ? next()
    : res.status(403).json({ error: 'FORBIDDEN' });
}
