# Axé Gestão — V5 backend scaffold

Foi adicionada uma estrutura inicial de API Node.js/Express, com rotas de autenticação,
integrantes e mensalidades, validação de entradas, cookie de sessão HttpOnly,
hash de token de sessão, rate limit no login e verificação de papéis.

O banco de dados continua não selecionado e não conectado, conforme solicitado.
A API falha fechada e informa `DATABASE_NOT_CONFIGURED` até que seja implementado
o adaptador correspondente. Não existe ainda provisionamento do primeiro administrador.
Portanto, esta entrega é uma base técnica para continuar, não um serviço publicado ou
pronto para receber dados pessoais reais.
