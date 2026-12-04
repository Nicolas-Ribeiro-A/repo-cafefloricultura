import { z } from "zod";
 
export const CATEGORIAS = ["Café", "Flores", "Presentes"];
export const PERFIS = ["gerente", "atendente"];
export const STATUS = ["Aberto", "Entregue", "Cancelado"];
 
export const loginSchema = z.object({
  email: z.email("Informe um e-mail válido."),
  senha: z.string().min(1, "Informe a senha."),
});
 
export const funcionarioSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome.").max(100),
  email: z.email("Informe um e-mail válido.").max(100),
  senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres.").max(72),
  tipo: z.enum(PERFIS, { error: "Escolha o perfil." }),
});
 
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome.").max(100),
  categoria: z.enum(CATEGORIAS, { error: "Escolha a categoria." }),
  preco: z.number({ error: "Informe o preço." }).min(0, "O preço não pode ser negativo."),
});
 
export const movimentacaoSchema = z.object({
  tipo: z.enum(["entrada", "saida"], { error: "Escolha entrada ou saída." }),
  quantidade: z.number({ error: "Informe a quantidade." }).int("Use um número inteiro.").positive("A quantidade deve ser maior que zero."),
  motivo: z.string().trim().min(3, "Informe o motivo (ex.: compra do fornecedor, flores murchas).").max(150),
});
 
export const pedidoSchema = z.object({
  cliente_nome: z.string().trim().min(2, "Informe o nome do cliente.").max(100),
  observacao: z.string().trim().max(300).nullable(),
  itens: z
    .array(z.object({ produto_id: z.number().int().positive(), quantidade: z.number().int().positive() }))
    .min(1, "Adicione pelo menos um produto.")
    .refine((itens) => new Set(itens.map((i) => i.produto_id)).size === itens.length, "O mesmo produto foi informado duas vezes."),
});
 
export const statusSchema = z.object({
  status: z.enum(STATUS, { error: "Status inválido." }),
});