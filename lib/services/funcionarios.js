import db from "@/lib/db";
import { gerarHash } from "@/lib/auth";
import { ErroDeNegocio, NaoEncontrado } from "@/lib/erros";
import { registrarAuditoria } from "@/lib/services/auditoria";
 
const CAMPOS = "id, nome, email, tipo"; // nunca devolvemos o senha_hash
 
export function listarFuncionarios() {
  return db.prepare(`SELECT ${CAMPOS} FROM usuarios ORDER BY nome`).all();
}
 
export function buscarFuncionario(id) {
  const funcionario = db.prepare(`SELECT ${CAMPOS} FROM usuarios WHERE id = ?`).get(id);
  if (!funcionario) throw new NaoEncontrado("Funcionário não encontrado.");
  return funcionario;
}
 
export function criarFuncionario(dados, gerente) {
  const existe = db.prepare("SELECT id FROM usuarios WHERE email = ?").get(dados.email);
  if (existe) throw new ErroDeNegocio("Este e-mail já está cadastrado.");
  const { lastInsertRowid } = db
    .prepare("INSERT INTO usuarios (nome, email, senha_hash, tipo) VALUES (?, ?, ?, ?)")
    .run(dados.nome, dados.email, gerarHash(dados.senha), dados.tipo);
  registrarAuditoria(gerente, "Funcionário cadastrado", `${dados.nome} (${dados.tipo})`);
  return buscarFuncionario(lastInsertRowid);
}
 
export function excluirFuncionario(id, gerente) {
  const funcionario = buscarFuncionario(id);
  if (id === gerente.id) throw new ErroDeNegocio("Você não pode excluir a sua própria conta.");
  db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
  registrarAuditoria(gerente, "Funcionário excluído", funcionario.nome);
}