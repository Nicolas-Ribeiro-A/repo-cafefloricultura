import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { ESTOQUE_BAIXO, listarProdutos } from "@/lib/services/produtos";
import { CATEGORIAS } from "@/lib/validacao";
import { camposProduto } from "@/lib/formularios";
import { reais } from "@/lib/formato";
import Formulario from "@/components/Formulario";
 
export default async function PaginaProdutos({ searchParams }) {
  const usuario = await exigirLoginNaPagina();
  const { categoria = "" } = await searchParams;
  const produtos = listarProdutos(categoria);
 
  return (
    <div>
      <h1>Produtos e estoque</h1>
      <p>
        Filtrar: <Link href="/produtos">Todos</Link>
        {CATEGORIAS.map((c) => (
          <span key={c}> · <Link href={`/produtos?categoria=${c}`}>{c}</Link></span>
        ))}
      </p>
 
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Estoque</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((p) => (
              <tr key={p.id}>
                <td><Link href={`/produtos/${p.id}`}>{p.nome}</Link></td>
                <td>{p.categoria}</td>
                <td>{reais(p.preco)}</td>
                <td>
                  {p.estoque}{" "}
                  {p.estoque < ESTOQUE_BAIXO && <span className="etiqueta vermelha">baixo</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      {usuario.tipo === "gerente" && (
        <>
          <h2>Novo produto</h2>
          <p>O produto começa com estoque 0. Depois, registre uma entrada na página dele.</p>
          <Formulario campos={camposProduto} url="/api/produtos" destino="/produtos/:id" textoBotao="Cadastrar produto" />
        </>
      )}
    </div>
  );
}