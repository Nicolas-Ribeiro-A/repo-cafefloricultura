import { Suspense } from "react";
import "./globals.css";
import Menu from "@/components/Menu";
 
export const metadata = {
  title: "Café Floricultura",
  description: "Gestão interna de produtos, estoque e pedidos de um café floricultura",
};
 
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {/* O menu depende do usuário logado; enquanto carrega, mostra a barra vazia */}
        <Suspense fallback={<header className="menu" />}>
          <Menu />
        </Suspense>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}