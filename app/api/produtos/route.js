import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { produtoSchema } from "@/lib/validacao";
import { criarProduto, listarProdutos } from "@/lib/services/produtos";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/produtos?categoria=Flores  (usuário logado)
export async function GET(request) {
  await connection(); // sempre buscar dados novos no banco
  try {
    await exigirUsuario();
    const p = request.nextUrl.searchParams;
    return Response.json(listarProdutos(p.get("categoria") || ""));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/produtos  (somente gerente)
export async function POST(request) {
  try {
    const usuario = await exigirUsuario("gerente");
    const dados = await lerCorpo(request, produtoSchema);
    return Response.json(criarProduto(dados, usuario), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}