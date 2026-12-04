import { connection } from "next/server";
import { lerId, respostaDeErro } from "@/lib/api";
import { buscarPedido } from "@/lib/services/pedidos";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/pedidos/1  (usuário logado)
export async function GET(request, { params }) {
  await connection();
  try {
    await exigirUsuario();
    const id = await lerId(params);
    return Response.json(buscarPedido(id));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}