# Login e permissões — etapa de interface

Esta versão acrescenta uma tela de entrada e uma demonstração visual dos dois perfis:
- Administrador: acesso demonstrativo ao painel e aos módulos de gestão.
- Filho(a) da casa: entrada demonstrativa direcionada ao Meu Axé.

**Atenção:** a tela não valida credenciais e não representa segurança real. Os campos aceitam qualquer texto e a seleção de perfil ocorre somente no navegador. Não publique para uso com dados reais.

## Implementação necessária no servidor
- Cadastro de usuários e armazenamento de senhas somente com hash forte (Argon2id ou bcrypt).
- Sessões seguras, cookies HttpOnly/Secure/SameSite, proteção CSRF quando aplicável e limitação de tentativas.
- Papéis definidos no servidor: `admin` e `member`.
- Vínculo entre usuário e cadastro do integrante.
- Autorização em cada endpoint: integrante só consulta os próprios dados; administrador recebe permissões administrativas.
- Recuperação de senha com token temporário e fluxo seguro.
- Auditoria de ações administrativas e encerramento/revogação de sessões.
- Testes para impedir que um integrante acesse dados de outro alterando IDs ou URLs.

O banco continua deliberadamente indefinido, conforme preferência do responsável pelo Axé Gestão.
