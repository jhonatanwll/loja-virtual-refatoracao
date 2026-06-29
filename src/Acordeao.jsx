import { useState } from "react";

// Acordeao — mostra ou esconde um conteúdo ao clicar no título.
// Props: titulo (string), conteudo (string).
export default function Acordeao({ titulo, conteudo }) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="acordeao">
      <button onClick={() => setAberto(!aberto)}>{titulo}</button>
      {aberto && <p>{conteudo}</p>}
    </div>
  );
}
