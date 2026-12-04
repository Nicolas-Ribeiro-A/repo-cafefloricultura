import { lerId, respostaDeErro } from "@/lib/api";
import { excluirFuncionario } from "@/lib/services/funcionarios";
import { exigirUsuario } from "@/lib/auth";
 
// DELETE /api/funcionarios/1  (somente gerente)
export async function DELETE(request, { params }) {
  try {
    const usuario = await exigirUsuario("gerente");
    const id = await lerId(params);
    excluirFuncionario(id, usuario);
    return new Response(null, { status: 204 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}