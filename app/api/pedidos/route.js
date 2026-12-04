import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { pedidoSchema } from "@/lib/validacao";
import { criarPedido, listarPedidos } from "@/lib/services/pedidos";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/pedidos?status=Aberto  (usuário logado)
export async function GET(request) {
  await connection(); // sempre buscar dados novos no banco
  try {
    await exigirUsuario();
    const p = request.nextUrl.searchParams;
    return Response.json(listarPedidos(p.get("status") || ""));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/pedidos  (usuário logado)
export async function POST(request) {
  try {
    const usuario = await exigirUsuario();
    const dados = await lerCorpo(request, pedidoSchema);
    return Response.json(criarPedido(dados, usuario), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}