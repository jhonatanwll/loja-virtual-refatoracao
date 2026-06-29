// Avaliacao — mostra a nota de um produto (de 0 a 5).
// Props: nota (number).
export default function Avaliacao({ nota }) {
  return <span aria-label={`Nota ${nota} de 5`}>★ {nota}/5</span>;
}
