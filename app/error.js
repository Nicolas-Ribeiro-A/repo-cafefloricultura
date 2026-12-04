"use client";
 
// Exibido quando acontece um erro inesperado em alguma página
export default function Erro({ reset }) {
  return (
    <div>
      <h1>Algo deu errado</h1>
      <p className="alerta">Não foi possível carregar esta página.</p>
      <button onClick={() => reset()}>Tentar novamente</button>
    </div>
  );
}