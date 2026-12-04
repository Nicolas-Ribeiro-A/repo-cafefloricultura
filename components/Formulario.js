"use client";
 
import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";
 
// Formulário reutilizável, montado a partir da lista "campos".
// Cada campo é um objeto: { nome, rotulo, tipo, opcoes, numero, opcional }
//   tipo: "text" (padrão), "email", "password", "number", "date", "time",
//         "textarea", "select" ou "checkbox"
//   opcoes: lista [{ valor, texto }] usada quando tipo = "select"
//   numero: true para enviar o valor de um select como número
//   opcional: true para enviar null quando o campo ficar vazio
// Ao enviar, os dados vão para "url" com o "metodo" (POST, PUT...).
// "corpoExtra": dados fixos enviados junto (ex.: { licao_id: 3 }), sem aparecer na tela.
// "destino": página aberta depois de salvar (":id" vira o id devolvido pela API).
// Sem "destino", o formulário é limpo e a página atual é atualizada.
export default function Formulario({ campos, valores = {}, corpoExtra = {}, url, metodo = "POST", destino, textoBotao = "Salvar" }) {
  const router = useRouter();
  const inicial = {};
  for (const campo of campos) {
    inicial[campo.nome] = valores[campo.nome] ?? (campo.tipo === "checkbox" ? false : "");
  }
  const [dados, setDados] = useState(inicial);
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [enviando, setEnviando] = useState(false);
 
  function alterar(evento) {
    const { name, type, value, checked } = evento.target;
    setDados({ ...dados, [name]: type === "checkbox" ? checked : value });
  }
 
  // Os campos do HTML sempre devolvem texto: convertemos para o tipo que a API espera
  function montarCorpo() {
    const corpo = { ...corpoExtra };
    for (const campo of campos) {
      const valor = dados[campo.nome];
      if (campo.tipo === "checkbox") corpo[campo.nome] = Boolean(valor);
      else if (campo.tipo === "number" || campo.numero) corpo[campo.nome] = valor === "" ? null : Number(valor);
      else if (valor === "" && campo.opcional) corpo[campo.nome] = null;
      else corpo[campo.nome] = valor;
    }
    return corpo;
  }
 
  async function enviar(evento) {
    evento.preventDefault(); // evita recarregar a página
    setEnviando(true);
    setErros({});
    setMensagem("");
 
    const resposta = await chamarApi(url, metodo, montarCorpo());
 
    setEnviando(false);
    if (!resposta.ok) {
      setErros(resposta.dados?.campos || {});
      setMensagem(resposta.dados?.erro || "Não foi possível salvar.");
      return;
    }
    if (destino) router.push(destino.replace(":id", resposta.dados?.id));
    else setDados(inicial);
    router.refresh(); // busca os dados atualizados do servidor
  }
 
  function entrada(campo) {
    const comum = { name: campo.nome, onChange: alterar };
    if (campo.tipo === "checkbox") return <input type="checkbox" {...comum} checked={dados[campo.nome]} />;
    if (campo.tipo === "textarea") return <textarea rows={4} {...comum} value={dados[campo.nome]} />;
    if (campo.tipo === "select") {
      return (
        <select {...comum} value={dados[campo.nome]}>
          <option value="">Selecione...</option>
          {campo.opcoes.map((opcao) => (
            <option key={opcao.valor} value={opcao.valor} disabled={opcao.desabilitada}>
              {opcao.texto}
            </option>
          ))}
        </select>
      );
    }
    return <input type={campo.tipo || "text"} step={campo.passo} {...comum} value={dados[campo.nome]} />;
  }
 
  return (
    <form onSubmit={enviar} className="formulario" noValidate>
      {mensagem && <p className="alerta">{mensagem}</p>}
 
      {campos.map((campo) => (
        <label key={campo.nome} className={campo.tipo === "checkbox" ? "marcar" : undefined}>
          {campo.rotulo}
          {entrada(campo)}
          {erros[campo.nome] && <span className="erro-campo">{erros[campo.nome][0]}</span>}
        </label>
      ))}
 
      <div>
        <button type="submit" disabled={enviando}>
          {enviando ? "Enviando..." : textoBotao}
        </button>
      </div>
    </form>
  );
}