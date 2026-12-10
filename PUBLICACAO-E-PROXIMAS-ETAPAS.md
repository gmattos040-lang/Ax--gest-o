# Axé Gestão — estado da versão e publicação

## O que a versão demonstrativa inclui
- Interface responsiva para celular e computador, com identidade visual preta e dourada.
- Cadastro demonstrativo de integrantes.
- Controle demonstrativo de mensalidades: R$ 50,00, vencimento no dia 10.
- Meu Axé ilustrativo.
- Áreas de Estudos, Ervas e Kimbanda.
- Calendário para dias de toque, giras, funções e outros compromissos.
- Avisos da casa para comunicados.

## Como os dados funcionam nesta versão
Cadastros, pagamentos, eventos e avisos da interface são armazenados no navegador por meio do armazenamento local. Eles não são enviados para um servidor nem sincronizados com outros celulares ou computadores. O login e a seleção de perfil continuam sendo apenas demonstrações.

A API Node.js/Express no repositório é um esqueleto inicial com rotas de autenticação, integrantes e cobranças. Ela permanece sem adaptador de banco e falha de forma segura enquanto o banco não estiver configurado.

## Não usar com dados reais
Não inserir dados pessoais ou sensíveis nesta versão. A tela de login não autentica usuários de verdade, o Meu Axé ainda não garante isolamento entre integrantes e a interface não está ligada à API.

## Etapas obrigatórias antes de uso real
1. O responsável escolher o banco de dados e a hospedagem definitiva.
2. Implementar e testar o adaptador para o banco escolhido.
3. Criar com segurança o primeiro administrador e o fluxo de convite/cadastro.
4. Conectar a interface à API e implementar autenticação real.
5. Garantir autorização no servidor: cada integrante consulta somente os próprios dados.
6. Implementar geração mensal das cobranças, vencimento no dia 10 e cálculo de atraso.
7. Implementar sincronização, recuperação de senha, proteção CSRF conforme a arquitetura, logs seguros e backups.
8. Configurar variáveis de ambiente, HTTPS, domínio e monitoramento.
9. Realizar testes de segurança, revisão de privacidade e medidas compatíveis com a LGPD.

## Regra financeira definida
- Mensalidade fixa: R$ 50,00 por integrante.
- Vencimento: dia 10 de cada mês.
- Situações previstas: em aberto, pago e em atraso.

**O banco de dados permanece deliberadamente sem escolha e sem conexão, conforme decisão do responsável.**
