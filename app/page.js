import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { resumoDoPainel } from "@/lib/services/pedidos";
import { ESTOQUE_BAIXO } from "@/lib/services/produtos";
import { reais } from "@/lib/formato";
 
export default async function Inicio() {
  const usuario = await exigirLoginNaPagina();
  const resumo = resumoDoPainel(ESTOQUE_BAIXO);
 
  return (
    <div>
      <div className="barra">
        <h1>Bom trabalho, {usuario.nome}!</h1>
        <Link href="/pedidos/novo" className="botao">+ Novo pedido</Link>
      </div>
      <div className="cartoes">
        <Link href="/pedidos?status=Aberto" className="cartao"><strong>{resumo.abertos}</strong> pedido(s) em aberto</Link>
        <div className="cartao"><strong>{reais(resumo.vendidoHoje)}</strong> vendidos hoje</div>
        <Link href="/produtos" className="cartao"><strong>{resumo.baixos.length}</strong> produto(s) com estoque baixo</Link>
      </div>
      {resumo.baixos.length > 0 && (
        <p className="alerta">
          Estoque baixo (menos de {ESTOQUE_BAIXO}):{" "}
          {resumo.baixos.map((p) => `${p.nome} (${p.estoque})`).join(", ")}
        </p>
      )}
    </div>
  );
}