import { useState } from "react";

// BarraBusca — campo de busca controlado pelo estado.
// Sem props. Mostra o termo digitado abaixo do campo.
export default function BarraBusca() {
  const [termo, setTermo] = useState("");

  return (
    <div>
      <label htmlFor="busca">Buscar produtos</label>
      <input
        id="busca"
        type="text"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
      />
      <p>{termo ? `Resultados para: ${termo}` : "Digite para buscar"}</p>
    </div>
  );
}
