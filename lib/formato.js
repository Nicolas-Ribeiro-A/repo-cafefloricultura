// Funções para exibir valores no padrão brasileiro
export function reais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
 
export const corDoStatus = { Aberto: "amarela", Entregue: "", Cancelado: "cinza" };