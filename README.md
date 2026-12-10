# Backend inicial — Axé Gestão

## Estado
É um esqueleto de API Node.js/Express com validação, cabeçalhos de segurança, limitação de tentativas de login, hash de senha via bcrypt, sessão em cookie HttpOnly e autorização por papel nos endpoints. **Não está pronto para produção**: ainda não existe adaptador conectado ao banco nem fluxo de criação segura do primeiro administrador.

A API responde `503 DATABASE_NOT_CONFIGURED` até um adaptador real ser implementado e carregado. O adaptador padrão falha fechado. Isso é intencional: não foi escolhido banco de dados.

## Executar
1. Instale Node.js 20 ou superior.
2. Entre na pasta `backend`.
3. Execute `npm install`.
4. Copie `.env.example` para `.env`.
5. Defina `JWT_SECRET` com segredo aleatório longo.
6. Execute `npm run dev`.

## Rotas planejadas/implementadas
- `GET /api/health`
- `POST /api/auth/login` — e-mail e senha; sessão HttpOnly.
- `POST /api/auth/logout`
- `GET /api/members` — administrador.
- `POST /api/members` — administrador.
- `GET /api/members/me` — integrante autenticado.
- `GET /api/charges` — administrador vê todas; integrante vê somente suas cobranças.
- `POST /api/charges` — administrador; valor fixo de 5000 centavos (R$ 50,00).
- `POST /api/charges/:chargeId/payments` — administrador.

## Próximas implementações obrigatórias
- Implementar e testar um adaptador para o banco que o responsável escolher.
- Criar fluxo de convite/cadastro e primeiro administrador; nunca permitir cadastro público de admin.
- Adicionar proteção CSRF adequada ao modo de hospedagem escolhido.
- Validar origem, HTTPS, política de cookies, logs sem dados sensíveis, backups e migrações.
- Implementar geração mensal automática das cobranças com vencimento dia 10 e transição para atraso.
- Criar testes automatizados de autorização horizontal/vertical, especialmente garantindo que um filho nunca leia dados de outro.
- Revisar LGPD, retenção e exclusão de dados.

**Não use esta API com dados reais antes dessas etapas e de uma revisão de segurança.**
