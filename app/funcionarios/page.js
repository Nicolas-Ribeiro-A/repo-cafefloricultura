import { exigirLoginNaPagina } from "@/lib/auth";
import { listarFuncionarios } from "@/lib/services/funcionarios";
import { camposFuncionario } from "@/lib/formularios";
import Formulario from "@/components/Formulario";
import BotaoAcao from "@/components/BotaoAcao";
 
// Gerenciamento de funcionários: somente gerente
export default async function PaginaFuncionarios() {
  const gerente = await exigirLoginNaPagina("gerente");
  const funcionarios = listarFuncionarios();
 
  return (
    <div>
      <h1>Funcionários</h1>
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Perfil</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {funcionarios.map((f) => (
              <tr key={f.id}>
                <td>{f.nome}</td>
                <td>{f.email}</td>
                <td>{f.tipo}</td>
                <td>
                  {f.id !== gerente.id && (
                    <BotaoAcao url={`/api/funcionarios/${f.id}`} metodo="DELETE" texto="Excluir" confirmar={`Excluir ${f.nome}?`} perigo />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Novo funcionário</h2>
      <Formulario campos={camposFuncionario} url="/api/funcionarios" textoBotao="Cadastrar funcionário" />
    </div>
  );
}