import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../middleware/auth.js';

const chargeSchema = z.object({
  memberId: z.string().uuid(),
  referenceMonth: z.string().regex(/^\\d{4}-\\d{2}$/),
  dueDate: z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/)
});

export function chargeRoutes(adapter) {
  const router = Router();
  router.use(requireAuth(adapter));
  router.get('/', async (req, res) => {
    try {
      if (req.user.role === 'admin') return res.json({ charges: await adapter.listCharges() });
      const member = await adapter.getMemberForUser(req.user.id);
      if (!member) return res.status(404).json({ error: 'MEMBER_NOT_FOUND' });
      return res.json({ charges: await adapter.listChargesForMember(member.id) });
    } catch { return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' }); }
  });
  router.post('/', requireRole('admin'), async (req, res) => {
    const parsed = chargeSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'INVALID_INPUT' });
    try {
      const charge = await adapter.createCharge({
        ...parsed.data, amountCents: 5000
      });
      return res.status(201).json({ charge });
    } catch { return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' }); }
  });
  router.post('/:chargeId/payments', requireRole('admin'), async (req, res) => {
    const parsed = z.object({
      paidAt: z.string().regex(/^\\d{4}-\\d{2}-\\d{2}$/),
      amountCents: z.number().int().positive().max(100000000)
    }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'INVALID_INPUT' });
    try {
      const payment = await adapter.recordPayment({
        chargeId: req.params.chargeId, ...parsed.data, recordedBy: req.user.id
      });
      return res.status(201).json({ payment });
    } catch { return res.status(503).json({ error: 'DATABASE_NOT_CONFIGURED' }); }
  });
  return router;
}
