import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { listarProdutos } from "@/lib/services/produtos";
import NovoPedidoForm from "@/components/NovoPedidoForm";
 
export default async function NovoPedido() {
  await exigirLoginNaPagina();
  const produtos = listarProdutos();
 
  return (
    <div>
      <Link href="/pedidos">← Voltar</Link>
      <h1>Novo pedido</h1>
      <NovoPedidoForm produtos={produtos} />
    </div>
  );
}