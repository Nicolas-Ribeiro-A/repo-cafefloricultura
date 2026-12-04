import db from "@/lib/db";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
import { registrarAuditoria } from "@/lib/services/auditoria";
import { buscarProduto, movimentar } from "@/lib/services/produtos";
 
const SELECT_PEDIDO = `
  SELECT p.*, u.nome AS atendente FROM pedidos p
  LEFT JOIN usuarios u ON u.id = p.usuario_id`;
 
export function listarPedidos(status = "") {
  return db
    .prepare(`${SELECT_PEDIDO} WHERE (@status = '' OR p.status = @status) ORDER BY p.id DESC`)
    .all({ status });
}
 
export function buscarPedido(id) {
  const pedido = db.prepare(`${SELECT_PEDIDO} WHERE p.id = ?`).get(id);
  if (!pedido) throw new NaoEncontrado("Pedido não encontrado.");
  pedido.itens = db
    .prepare(
      `SELECT i.*, pr.nome AS produto_nome FROM itens_pedido i
       JOIN produtos pr ON pr.id = i.produto_id WHERE i.pedido_id = ?`
    )
    .all(id);
  return pedido;
}
 
// Registra o pedido e dá saída no estoque de cada item, tudo em uma transação
export function criarPedido(dados, usuario) {
  const criar = db.transaction(() => {
    const itens = dados.itens.map((item) => ({ ...item, preco: buscarProduto(item.produto_id).preco }));
    const total = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0);
    const { lastInsertRowid: pedidoId } = db
      .prepare("INSERT INTO pedidos (cliente_nome, observacao, total, usuario_id) VALUES (?, ?, ?, ?)")
      .run(dados.cliente_nome, dados.observacao, Math.round(total * 100) / 100, usuario.id);
    const inserirItem = db.prepare(
      "INSERT INTO itens_pedido (pedido_id, produto_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)"
    );
    for (const item of itens) {
      inserirItem.run(pedidoId, item.produto_id, item.quantidade, item.preco);
      movimentar(item.produto_id, { tipo: "saida", quantidade: item.quantidade, motivo: `Pedido #${pedidoId}` }, usuario);
    }
    return pedidoId;
  });
  const pedido = buscarPedido(criar());
  registrarAuditoria(usuario, "Pedido registrado", `Pedido #${pedido.id} para ${pedido.cliente_nome}: R$ ${pedido.total.toFixed(2)}`);
  return pedido;
}
 
// Aberto -> Entregue ou Aberto -> Cancelado (o cancelamento devolve o estoque)
export function mudarStatus(id, novoStatus, usuario) {
  const pedido = buscarPedido(id);
  if (pedido.status !== "Aberto" || novoStatus === "Aberto") {
    throw new ErroDeNegocio(`Não é possível passar de "${pedido.status}" para "${novoStatus}".`);
  }
  db.transaction(() => {
    db.prepare("UPDATE pedidos SET status = ? WHERE id = ?").run(novoStatus, id);
    if (novoStatus === "Cancelado") {
      for (const item of pedido.itens) {
        movimentar(item.produto_id, { tipo: "entrada", quantidade: item.quantidade, motivo: `Cancelamento do pedido #${id}` }, usuario);
      }
    }
  })();
  registrarAuditoria(usuario, `Pedido ${novoStatus.toLowerCase()}`, `Pedido #${id}`);
  return buscarPedido(id);
}
 
export function resumoDoPainel(estoqueBaixo) {
  return {
    abertos: db.prepare("SELECT COUNT(*) AS total FROM pedidos WHERE status = 'Aberto'").get().total,
    vendidoHoje: db
      .prepare(
        "SELECT COALESCE(SUM(total), 0) AS total FROM pedidos WHERE status <> 'Cancelado' AND date(criado_em) = date('now', 'localtime')"
      )
      .get().total,
    baixos: db.prepare("SELECT * FROM produtos WHERE estoque < ? ORDER BY estoque").all(estoqueBaixo),
  };
}