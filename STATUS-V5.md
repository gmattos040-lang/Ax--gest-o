# Axé Gestão — estado atual

## Interface
A interface responsiva contém visão geral, filhos da casa, mensalidades, Meu Axé, Estudos, Ervas, Kimbanda, Avisos e Calendário. Os módulos demonstrativos armazenam dados no navegador; não há sincronização entre dispositivos.

## Backend
Existe uma estrutura inicial de API Node.js/Express com rotas de autenticação, integrantes e mensalidades, validação de entradas, cookie HttpOnly, hash de token de sessão, rate limit no login e verificação de papéis.

## Pendências críticas
O banco de dados continua sem escolha e sem conexão, conforme solicitado. A API falha de forma segura com `DATABASE_NOT_CONFIGURED` até existir um adaptador real. Ainda faltam criação segura do primeiro administrador, integração da interface com a API, isolamento de dados por integrante, geração automática das cobranças, testes de segurança, backups e revisão de privacidade.

**Conclusão:** versão demonstrativa ampliada, não pronta para uso com dados pessoais reais nem para operação de um terreiro em produção.
