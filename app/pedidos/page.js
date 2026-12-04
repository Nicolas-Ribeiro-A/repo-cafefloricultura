import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { listarPedidos } from "@/lib/services/pedidos";
import { STATUS } from "@/lib/validacao";
import { corDoStatus, reais } from "@/lib/formato";
 
export default async function PaginaPedidos({ searchParams }) {
  await exigirLoginNaPagina();
  const { status = "" } = await searchParams;
  const pedidos = listarPedidos(status);
 
  return (
    <div>
      <div className="barra">
        <h1>Pedidos</h1>
        <Link href="/pedidos/novo" className="botao">+ Novo pedido</Link>
      </div>
      <p>
        Filtrar: <Link href="/pedidos">Todos</Link>
        {STATUS.map((s) => (
          <span key={s}> · <Link href={`/pedidos?status=${s}`}>{s}</Link></span>
        ))}
      </p>
      {pedidos.length === 0 ? (
        <p>Nenhum pedido encontrado.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th>Nº</th>
                <th>Data</th>
                <th>Cliente</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td><Link href={`/pedidos/${p.id}`}>#{p.id}</Link></td>
                  <td>{p.criado_em}</td>
                  <td>{p.cliente_nome}</td>
                  <td>{reais(p.total)}</td>
                  <td><span className={`etiqueta ${corDoStatus[p.status]}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}