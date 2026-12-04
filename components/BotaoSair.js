"use client";
 
import { useRouter } from "next/navigation";
import { chamarApi } from "@/lib/cliente";
 
export default function BotaoSair() {
  const router = useRouter();
 
  async function sair() {
    await chamarApi("/api/auth/logout", "POST");
    router.push("/login");
    router.refresh(); // atualiza o menu (que mostra o usuário logado)
  }
 
  return (
    <button onClick={sair} className="botao-secundario">Sair</button>
  );
}