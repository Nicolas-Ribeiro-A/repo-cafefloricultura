"use client";
 
import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";
import { reais } from "@/lib/formato";
 
// Registro de pedido: dados do cliente + uma lista de produtos com quantidade
export default function NovoPedidoForm({ produtos }) {
  const router = useRouter();
  const [cliente, setCliente] = useState("");
  const [observacao, setObservacao] = useState("");
  const [quantidades, setQuantidades] = useState({}); // { idDoProduto: "2" }
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
 
  const itens = produtos
    .map((p) => ({ produto: p, quantidade: Number(quantidades[p.id] || 0) }))
    .filter((i) => i.quantidade > 0);
  const total = itens.reduce((soma, i) => soma + i.produto.preco * i.quantidade, 0);
 
  async function registrar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setErros({});
    setMensagem("");
    const resposta = await chamarApi("/api/pedidos", "POST", {
      cliente_nome: cliente,
      observacao: observacao || null,
      itens: itens.map((i) => ({ produto_id: i.produto.id, quantidade: i.quantidade })),
    });
    setEnviando(false);
    if (!resposta.ok) {
      setErros(resposta.dados.campos || {});
      setMensagem(resposta.dados.erro);
      return;
    }
    router.push(`/pedidos/${resposta.dados.id}`);
    router.refresh();
  }
 
  return (
    <form onSubmit={registrar} className="formulario" style={{ maxWidth: "none" }} noValidate>
      {mensagem && <p className="alerta">{mensagem}</p>}
      <label>
        Cliente
        <input value={cliente} onChange={(e) => setCliente(e.target.value)} />
        {erros.cliente_nome && <span className="erro-campo">{erros.cliente_nome[0]}</span>}
      </label>
      <label>
        Observação (opcional)
        <input value={observacao} onChange={(e) => setObservacao(e.target.value)} placeholder="Ex.: entregar às 15h" />
      </label>
 
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Preço</th>
              <th>Estoque</th>
              <th>Quantidade</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((p) => (
              <tr key={p.id}>
                <td>{p.nome}</td>
                <td>{reais(p.preco)}</td>
                <td>{p.estoque}</td>
                <td>
                  <input
                    type="number"
                    min="0"
                    max={p.estoque}
                    disabled={p.estoque === 0}
                    value={quantidades[p.id] ?? ""}
                    onChange={(e) => setQuantidades({ ...quantidades, [p.id]: e.target.value })}
                    aria-label={`Quantidade de ${p.nome}`}
                    style={{ width: 80 }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {erros.itens && <span className="erro-campo">{erros.itens[0]}</span>}
 
      <p style={{ fontSize: "1.2rem" }}>Total: <strong>{reais(total)}</strong></p>
      <div>
        <button type="submit" disabled={enviando}>{enviando ? "Registrando..." : "Registrar pedido"}</button>
      </div>
    </form>
  );
}