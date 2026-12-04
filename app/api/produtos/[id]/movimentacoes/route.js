import { connection } from "next/server";
import { lerCorpo, lerId, respostaDeErro } from "@/lib/api";
import { movimentacaoSchema } from "@/lib/validacao";
import { listarMovimentacoes, registrarMovimentacao } from "@/lib/services/produtos";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/produtos/1/movimentacoes  -> histórico de entradas e saídas (usuário logado)
export async function GET(request, { params }) {
  await connection();
  try {
    await exigirUsuario();
    const produtoId = await lerId(params);
    return Response.json(listarMovimentacoes(produtoId));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/produtos/1/movimentacoes  { tipo, quantidade, motivo }  (usuário logado)
export async function POST(request, { params }) {
  try {
    const usuario = await exigirUsuario();
    const produtoId = await lerId(params);
    const dados = await lerCorpo(request, movimentacaoSchema);
    return Response.json(registrarMovimentacao(produtoId, dados, usuario), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}