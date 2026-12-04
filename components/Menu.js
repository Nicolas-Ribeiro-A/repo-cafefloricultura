import Link from "next/link";
import { usuarioAtual } from "@/lib/auth";
import BotaoSair from "@/components/BotaoSair";
 
// Server Component: lê o cookie da sessão para saber quem está logado
export default async function Menu() {
  const usuario = await usuarioAtual();
 
  return (
    <header className="menu">
      <nav>
        <Link href="/" className="marca">🌷 Café Floricultura</Link>
        {usuario && (
          <>
            <Link href="/pedidos">Pedidos</Link>
            <Link href="/produtos">Produtos e estoque</Link>
            {usuario.tipo === "gerente" && <Link href="/funcionarios">Funcionários</Link>}
            {usuario.tipo === "gerente" && <Link href="/auditoria">Auditoria</Link>}
            <span className="usuario">{usuario.nome}</span>
            <BotaoSair />
          </>
        )}
      </nav>
    </header>
  );
}