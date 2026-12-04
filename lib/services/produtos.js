import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
import { registrarAuditoria } from "@/lib/services/auditoria";
 
export const ESTOQUE_BAIXO = 5;
 
export function listarProdutos(categoria = "") {
  return db
    .prepare("SELECT * FROM produtos WHERE (@categoria = '' OR categoria = @categoria) ORDER BY categoria, nome")
    .all({ categoria });
}
 
export function buscarProduto(id) {
  const produto = db.prepare("SELECT * FROM produtos WHERE id = ?").get(id);
  if (!produto) throw new NaoEncontrado("Produto não encontrado.");
  return produto;
}
 
function conferirNome(nome, idAtual = 0) {
  const outro = db.prepare("SELECT id FROM produtos WHERE nome = ? AND id <> ?").get(nome, idAtual);
  if (outro) throw new ErroDeNegocio("Já existe um produto com este nome.");
}
 
// O produto nasce com estoque 0: a quantidade entra por uma movimentação de entrada
export function criarProduto(dados, usuario) {
  conferirNome(dados.nome);
  const { lastInsertRowid } = db
    .prepare("INSERT INTO produtos (nome, categoria, preco) VALUES (@nome, @categoria, @preco)")
    .run(dados);
  registrarAuditoria(usuario, "Produto cadastrado", dados.nome);
  return buscarProduto(lastInsertRowid);
}
 
export function atualizarProduto(id, dados, usuario) {
  const antes = buscarProduto(id);
  conferirNome(dados.nome, id);
  db.prepare("UPDATE produtos SET nome = @nome, categoria = @categoria, preco = @preco WHERE id = @id").run({ ...dados, id });
  registrarAuditoria(usuario, "Produto alterado", `${antes.nome}: preço de ${antes.preco} para ${dados.preco}`);
  return buscarProduto(id);
}
 
export function excluirProduto(id, usuario) {
  const produto = buscarProduto(id);
  const { total } = db.prepare("SELECT COUNT(*) AS total FROM itens_pedido WHERE produto_id = ?").get(id);
  if (total > 0) throw new ErroDeNegocio("Este produto aparece em pedidos e não pode ser excluído.");
  db.transaction(() => {
    db.prepare("DELETE FROM movimentacoes WHERE produto_id = ?").run(id);
    db.prepare("DELETE FROM produtos WHERE id = ?").run(id);
  })();
  registrarAuditoria(usuario, "Produto excluído", produto.nome);
}
 
export function listarMovimentacoes(produtoId) {
  return db
    .prepare(
      `SELECT m.*, u.nome AS usuario_nome FROM movimentacoes m
       LEFT JOIN usuarios u ON u.id = m.usuario_id
       WHERE m.produto_id = ? ORDER BY m.id DESC`
    )
    .all(produtoId);
}
 
// Entrada (compra, reposição) ou saída (perda, consumo) de estoque.
// Também é usada pelos pedidos. Não abre transação própria: quem chama decide.
export function movimentar(produtoId, { tipo, quantidade, motivo }, usuario) {
  const produto = buscarProduto(produtoId);
  if (tipo === "saida" && quantidade > produto.estoque) {
    throw new ErroDeNegocio(`Estoque insuficiente de "${produto.nome}": há ${produto.estoque}.`);
  }
  const sinal = tipo === "entrada" ? 1 : -1;
  db.prepare("UPDATE produtos SET estoque = estoque + ? WHERE id = ?").run(sinal * quantidade, produtoId);
  db.prepare(
    "INSERT INTO movimentacoes (produto_id, tipo, quantidade, motivo, usuario_id) VALUES (?, ?, ?, ?, ?)"
  ).run(produtoId, tipo, quantidade, motivo, usuario.id);
  return produto;
}
 
// Usada pela rota da API: movimenta e registra na auditoria
export function registrarMovimentacao(produtoId, dados, usuario) {
  const produto = db.transaction(() => movimentar(produtoId, dados, usuario))();
  registrarAuditoria(usuario, `Estoque: ${dados.tipo}`, `${dados.quantidade} x ${produto.nome} (${dados.motivo})`);
  return buscarProduto(produtoId);
}