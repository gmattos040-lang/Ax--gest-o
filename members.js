import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../middleware/auth.js';

const memberSchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  email: z.string().email().max(254).optional().or(z.literal('')),
  status: z.enum(['active', 'inactive']).default('active')
});

export function memberRoutes(adapter) {
  const router = Router();
  router.use(requireAuth(adapter));
  router.get('/', requireRole('admin'), async (_req, res) => {
    try { return res.json({ members: await adapter.listMembers() }); }
    catch { return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' }); }
  });
  router.post('/', requireRole('admin'), async (req, res) => {
    const parsed = memberSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'INVALID_INPUT' });
    try { return res.status(201).json({ member: await adapter.createMember(parsed.data) }); }
    catch { return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' }); }
  });
  router.get('/me', requireRole('member'), async (req, res) => {
    try {
      const member = await adapter.getMemberForUser(req.user.id);
      if (!member) return res.status(404).json({ error: 'MEMBER_NOT_FOUND' });
      return res.json({ member });
    } catch { return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' }); }
  });
  return router;
}
