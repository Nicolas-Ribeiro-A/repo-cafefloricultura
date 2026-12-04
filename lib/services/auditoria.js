import db from "@/lib/db";
 
// Registra uma ação no log de auditoria (quem, o quê, detalhes e data)
export function registrarAuditoria(usuario, acao, detalhes) {
  db.prepare("INSERT INTO auditoria (usuario_nome, acao, detalhes) VALUES (?, ?, ?)").run(usuario.nome, acao, detalhes);
}
 
export function listarAuditoria(limite = 100) {
  return db.prepare("SELECT * FROM auditoria ORDER BY id DESC LIMIT ?").all(limite);
}