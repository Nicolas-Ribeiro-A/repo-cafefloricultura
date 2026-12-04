import Formulario from "@/components/Formulario";
 
const campos = [
  { nome: "email", rotulo: "E-mail", tipo: "email" },
  { nome: "senha", rotulo: "Senha", tipo: "password" },
];
 
// Não há cadastro aberto: os funcionários são cadastrados pelo gerente
export default function PaginaLogin() {
  return (
    <div>
      <h1>Acesso dos funcionários</h1>
      <Formulario campos={campos} url="/api/auth/login" destino="/" textoBotao="Entrar" />
    </div>
  );
}