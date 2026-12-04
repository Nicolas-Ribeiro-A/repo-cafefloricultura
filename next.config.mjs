/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
 
  // Cabeçalhos de segurança enviados em todas as respostas
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" }, // não "adivinhar" o tipo do arquivo
          { key: "X-Frame-Options", value: "DENY" }, // impede abrir o site dentro de um iframe
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};
 
export default nextConfig;