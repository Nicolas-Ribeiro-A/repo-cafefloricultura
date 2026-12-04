# Café Floricultura – Gestão Interna
Gestão interna de um café floricultura (produtos, estoque, pedidos, funcionários e auditoria),
feita com Next.js e SQLite para a disciplina de Programação 4.
 
## Como rodar
1. Instale o Node.js 20.9+
2. npm install
3. Copie .env.example para .env
4. npm run db:seed   (cria o banco com dados de exemplo)
5. npm run dev       (acesse http://localhost:3000)
 
## Contas de teste
- Gerente: julia@cafeflor.com / julia123
- Atendente: nicolas@cafeflor.com / nicolas123
 
## Rotas da API
| Método | Rota | Descrição |
| -- | -- | -- |
| POST	               | /api/auth/login	                                            |Login (e-mail e senha)
| POST	               | /api/auth/logout	                                            |Logout
| GET / POST           | /api/produtos?categoria=	                                    | Lista (logado) / cadastra (gerente)
| GET / PUT / DELETE   | /api/produtos/:id	Busca (logado)                              | altera e exclui (gerente)
| GET / POST           | /api/produtos/:id/movimentacoes                                | Histórico / registra entrada ou saída (logado)
| GET / POST           | /api/pedidos?status=                                           | Lista / registra pedido e dá saída no estoque (logado)
| GET                  | /api/pedidos/:id                                               | Pedido com itens (logado)
| PATCH	               | /api/pedidos/:id/status                                        | Entregue ou Cancelado (logado)
| GET / POST           | /api/funcionarios	                                            | Lista / cadastra (gerente)
| DELETE               | /api/funcionarios/:id	                                        | Exclui (gerente)
| GET	               | /api/auditoria	Últimas                                         | 100 ações (gerente)

## Grupo
- Nicolas Ribeiro
- Vinícius Nunes
- Júlia Felisberto
- Isadora Itapuan
- Guilherme Machado
- Gustavo Jeziel