// FiltroPreco — seletor de faixa de preço que avisa o pai ao mudar.
// Props: onFiltrar (function) — recebe o valor da faixa escolhida.
export default function FiltroPreco({ onFiltrar }) {
  return (
    <div>
      <label htmlFor="faixa">Faixa de preço</label>
      <select id="faixa" onChange={(e) => onFiltrar(e.target.value)}>
        <option value="todos">Todos</option>
        <option value="ate-50">Até R$ 50</option>
        <option value="50-200">R$ 50 a R$ 200</option>
        <option value="acima-200">Acima de R$ 200</option>
      </select>
    </div>
  );
}
