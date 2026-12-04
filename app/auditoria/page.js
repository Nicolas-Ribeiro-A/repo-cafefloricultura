import { exigirLoginNaPagina } from "@/lib/auth";
import { listarAuditoria } from "@/lib/services/auditoria";
 
// Log de auditoria: somente gerente
export default async function PaginaAuditoria() {
  await exigirLoginNaPagina("gerente");
  const registros = listarAuditoria();
 
  return (
    <div>
      <h1>Auditoria</h1>
      <p>Últimas 100 ações realizadas no sistema.</p>
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Data e hora</th>
              <th>Funcionário</th>
              <th>Ação</th>
              <th>Detalhes</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((r) => (
              <tr key={r.id}>
                <td>{r.data}</td>
                <td>{r.usuario_nome}</td>
                <td>{r.acao}</td>
                <td>{r.detalhes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}