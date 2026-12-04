import { connection } from "next/server";
import { respostaDeErro } from "@/lib/api";
import { listarAuditoria } from "@/lib/services/auditoria";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/auditoria  -> últimas ações registradas (somente gerente)
export async function GET(request) {
  await connection();
  try {
    await exigirUsuario("gerente");
    return Response.json(listarAuditoria());
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}