-- Referência inicial PostgreSQL. Revise antes de executar.
CREATE TABLE members (
  id UUID PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE monthly_charges (
  id UUID PRIMARY KEY,
  member_id UUID NOT NULL REFERENCES members(id),
  reference_month DATE NOT NULL,
  amount_cents INTEGER NOT NULL DEFAULT 5000 CHECK (amount_cents >= 0),
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','paid','overdue','cancelled')),
  UNIQUE(member_id, reference_month)
);
CREATE TABLE payments (
  id UUID PRIMARY KEY,
  charge_id UUID NOT NULL UNIQUE REFERENCES monthly_charges(id),
  paid_at DATE NOT NULL,
  amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Segurança: adicionar tabela de usuários, papéis, vínculo usuário-integrante,
-- políticas de acesso por linha e trilha de auditoria antes de produção.
