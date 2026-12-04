"use client";
 
import { useState } from "react";
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";
 
// Botão reutilizável que chama a API (ex.: excluir, cancelar, mudar status).
//   url, metodo, corpo: requisição que será feita
//   confirmar: pergunta exibida antes de executar (opcional)
//   destino: página aberta depois (sem ela, a página atual é atualizada)
export default function BotaoAcao({ url, metodo = "POST", corpo, texto, confirmar, destino, perigo = false }) {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
 
  async function executar() {
    if (confirmar && !confirm(confirmar)) return;
    setEnviando(true);
    setErro("");
    const resposta = await chamarApi(url, metodo, corpo);
    setEnviando(false);
    if (!resposta.ok) {
      setErro(resposta.dados?.erro || "Não foi possível concluir a ação.");
      return;
    }
    if (destino) router.push(destino);
    router.refresh();
  }
 
  return (
    <span className="acao">
      <button onClick={executar} disabled={enviando} className={perigo ? "botao-perigo" : undefined}>
        {enviando ? "..." : texto}
      </button>
      {erro && <span className="erro-campo">{erro}</span>}
    </span>
  );
}