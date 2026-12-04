import { connection } from "next/server";
import { lerCorpo, respostaDeErro } from "@/lib/api";
import { funcionarioSchema } from "@/lib/validacao";
import { criarFuncionario, listarFuncionarios } from "@/lib/services/funcionarios";
import { exigirUsuario } from "@/lib/auth";
 
// GET /api/funcionarios  (somente gerente)
export async function GET(request) {
  await connection(); // sempre buscar dados novos no banco
  try {
    await exigirUsuario("gerente");
    return Response.json(listarFuncionarios());
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}
 
// POST /api/funcionarios  (somente gerente)
export async function POST(request) {
  try {
    const usuario = await exigirUsuario("gerente");
    const dados = await lerCorpo(request, funcionarioSchema);
    return Response.json(criarFuncionario(dados, usuario), { status: 201 });
  } catch (erro) {
    return respostaDeErro(erro, request);
  }
}