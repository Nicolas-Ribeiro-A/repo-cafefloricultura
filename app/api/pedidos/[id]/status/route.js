import { lerCorpo, lerId, respostaDeErro } from "@/lib/api";
import { statusSchema } from "@/lib/validacao";
import { mudarStatus } from "@/lib/services/pedidos";
import { exigirUsuario } from "@/lib/auth";
 
// PATCH /api/pedidos/1/status  { "status": "Entregue" }  (usuário logado)
export async function PATCH(request, { params }) {
  try {
    const usuario = await exigirUsuario();
    const id = await lerId(params);
    const { status } = await lerCorpo(request, statusSchema);
    return Response.json(mudarStatus(id, status, usuario));
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}