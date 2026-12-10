import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { pathToFileURL } from 'node:url';
import { unavailableAdapter } from '../adapter.js';
import { authRoutes } from '../auth.js';
import { memberRoutes } from '../members.js';
import { chargeRoutes } from '../charges.js';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET precisa ter pelo menos 32 caracteres.');
}

const app = express();
const adapterModule = process.env.DATABASE_ADAPTER_MODULE;
let adapter = unavailableAdapter();
if (adapterModule) {
  const moduleUrl = adapterModule.startsWith('.')
    ? pathToFileURL(new URL(adapterModule, import.meta.url).pathname).href
    : adapterModule;
  const loaded = await import(moduleUrl);
  if (typeof loaded.createAdapter !== 'function') {
    throw new Error('O módulo do banco deve exportar createAdapter().');
  }
  adapter = await loaded.createAdapter();
}

app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '20kb' }));
app.use(cookieParser());
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map(x => x.trim()).filter(Boolean);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('ORIGIN_NOT_ALLOWED'));
  },
  credentials: true
}));
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ ok: true, databaseConfigured: Boolean(adapterModule) }));
app.use('/api/auth', authRoutes(adapter));
app.use('/api/members', memberRoutes(adapter));
app.use('/api/charges', chargeRoutes(adapter));
app.use((err, _req, res, _next) => {
  if (err.message === 'ORIGIN_NOT_ALLOWED') return res.status(403).json({ error: 'ORIGIN_NOT_ALLOWED' });
  return res.status(500).json({ error: 'SERVER_ERROR' });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => console.log(`Axé Gestão API ouvindo na porta ${port}`));
