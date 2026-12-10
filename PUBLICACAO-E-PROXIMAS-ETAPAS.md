# Axé Gestão — publicação e próximas etapas

## O que esta versão entrega
- Interface responsiva para celular e computador.
- Cadastro demonstrativo de integrantes.
- Controle demonstrativo de mensalidades de R$ 50,00, vencimento dia 10.
- Registro de pagamento por mês e resumo de valores em aberto.
- Aba Meu Axé ilustrativa.

## Limitações importantes
Esta versão é um protótipo de interface. Os dados ficam no armazenamento local do navegador.
Não há login real, sincronização entre aparelhos, API, banco conectado, recuperação de senha,
isolamento de dados entre integrantes, nem proteção de produção. A seleção de perfil é apenas visual.
Não insira dados pessoais reais ou informações sensíveis nesta versão.

## Antes de publicar para uso real
1. Escolher provedor de hospedagem e domínio.
2. Definir o banco de dados de sua preferência (a decisão fica com o responsável).
3. Criar API no servidor para cadastro, cobranças e pagamentos.
4. Implementar autenticação segura, recuperação de senha e papéis `admin` e `member`.
5. Garantir que cada integrante consulte somente os próprios dados no Meu Axé.
6. Criar geração mensal automática das cobranças, vencimento no dia 10 e regra de atraso.
7. Implementar backups, logs, validação, HTTPS e testes.
8. Revisar privacidade e conformidade com a LGPD, coletando apenas dados necessários.

## Regra de mensalidade definida
- Valor: R$ 50,00 para todos.
- Vencimento: dia 10 de cada mês.
- Situações previstas: em aberto, pago e em atraso.

## Arquitetura recomendada
Navegador (interface) → API autenticada (servidor) → banco de dados escolhido pelo responsável.
Credenciais e segredos devem permanecer no servidor, nunca no HTML/JavaScript público.
