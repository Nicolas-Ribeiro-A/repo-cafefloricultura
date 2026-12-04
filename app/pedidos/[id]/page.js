import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { buscarOu404 } from "@/lib/paginas";
import { buscarPedido } from "@/lib/services/pedidos";
import { corDoStatus, reais } from "@/lib/formato";
import BotaoAcao from "@/components/BotaoAcao";
 
export default async function DetalhesPedido({ params }) {
  await exigirLoginNaPagina();
  const pedido = await buscarOu404(params, buscarPedido);
  const url = `/api/pedidos/${pedido.id}/status`;
 
  return (
    <div>
      <Link href="/pedidos">← Voltar</Link>
      <h1>
        Pedido #{pedido.id} <span className={`etiqueta ${corDoStatus[pedido.status]}`}>{pedido.status}</span>
      </h1>
      <p>Cliente: {pedido.cliente_nome} · Atendente: {pedido.atendente || "-"} · {pedido.criado_em}</p>
      {pedido.observacao && <p className="aviso">{pedido.observacao}</p>}
 
      <ul>
        {pedido.itens.map((i) => (
          <li key={i.produto_id}>
            {i.quantidade} × {i.produto_nome} ({reais(i.preco_unitario)}) = {reais(i.quantidade * i.preco_unitario)}
          </li>
        ))}
      </ul>
      <p style={{ fontSize: "1.2rem" }}>Total: <strong>{reais(pedido.total)}</strong></p>
 
      {pedido.status === "Aberto" && (
        <p>
          <BotaoAcao url={url} metodo="PATCH" corpo={{ status: "Entregue" }} texto="Marcar como entregue" />
          <BotaoAcao url={url} metodo="PATCH" corpo={{ status: "Cancelado" }} texto="Cancelar pedido" confirmar="Cancelar? Os produtos voltam ao estoque." perigo />
        </p>
      )}
    </div>
  );
}