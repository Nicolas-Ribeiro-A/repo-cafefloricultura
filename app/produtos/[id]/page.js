import Link from "next/link";
import { exigirLoginNaPagina } from "@/lib/auth";
import { buscarOu404 } from "@/lib/paginas";
import { buscarProduto, listarMovimentacoes } from "@/lib/services/produtos";
import { camposMovimentacao, camposProduto } from "@/lib/formularios";
import { reais } from "@/lib/formato";
import Formulario from "@/components/Formulario";
import BotaoAcao from "@/components/BotaoAcao";
 
export default async function DetalhesProduto({ params }) {
  const usuario = await exigirLoginNaPagina();
  const produto = await buscarOu404(params, buscarProduto);
  const movimentacoes = listarMovimentacoes(produto.id);
 
  return (
    <div>
      <Link href="/produtos">← Voltar</Link>
      <h1>{produto.nome}</h1>
      <p>{produto.categoria} · {reais(produto.preco)} · Estoque: <strong>{produto.estoque}</strong></p>
 
      <h2>Registrar entrada ou saída</h2>
      <Formulario
        campos={camposMovimentacao}
        valores={{ tipo: "entrada" }}
        url={`/api/produtos/${produto.id}/movimentacoes`}
        textoBotao="Registrar movimentação"
      />
 
      <h2>Histórico do estoque</h2>
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Movimento</th>
              <th>Motivo</th>
              <th>Funcionário</th>
            </tr>
          </thead>
          <tbody>
            {movimentacoes.map((m) => (
              <tr key={m.id}>
                <td>{m.data}</td>
                <td>
                  <span className={`etiqueta ${m.tipo === "saida" ? "vermelha" : ""}`}>
                    {m.tipo === "entrada" ? "+" : "−"}{m.quantidade}
                  </span>
                </td>
                <td>{m.motivo}</td>
                <td>{m.usuario_nome || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
 
      {usuario.tipo === "gerente" && (
        <>
          <h2>Editar produto</h2>
          <Formulario
            key={JSON.stringify(produto)}
            campos={camposProduto}
            valores={produto}
            url={`/api/produtos/${produto.id}`}
            metodo="PUT"
            destino={`/produtos/${produto.id}`}
          />
          <h2>Excluir</h2>
          <BotaoAcao url={`/api/produtos/${produto.id}`} metodo="DELETE" texto="Excluir produto" confirmar="Excluir este produto?" destino="/produtos" perigo />
        </>
      )}
    </div>
  );
}