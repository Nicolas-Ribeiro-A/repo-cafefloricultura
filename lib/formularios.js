import { CATEGORIAS, PERFIS } from "@/lib/validacao";
 
// Configuração dos campos de cada formulário (usada pelo componente Formulario)
const opcoes = (lista) => lista.map((v) => ({ valor: v, texto: v }));
 
export const camposProduto = [
  { nome: "nome", rotulo: "Nome" },
  { nome: "categoria", rotulo: "Categoria", tipo: "select", opcoes: opcoes(CATEGORIAS) },
  { nome: "preco", rotulo: "Preço (R$)", tipo: "number", passo: "0.01" },
];
 
export const camposMovimentacao = [
  { nome: "tipo", rotulo: "Tipo", tipo: "select", opcoes: [{ valor: "entrada", texto: "Entrada (chegou mercadoria)" }, { valor: "saida", texto: "Saída (perda, consumo)" }] },
  { nome: "quantidade", rotulo: "Quantidade", tipo: "number" },
  { nome: "motivo", rotulo: "Motivo" },
];
 
export const camposFuncionario = [
  { nome: "nome", rotulo: "Nome" },
  { nome: "email", rotulo: "E-mail", tipo: "email" },
  { nome: "senha", rotulo: "Senha inicial", tipo: "password" },
  { nome: "tipo", rotulo: "Perfil", tipo: "select", opcoes: opcoes(PERFIS) },
];