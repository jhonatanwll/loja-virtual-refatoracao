// CardProduto — cartão de um produto na vitrine.
// Props: nome (string), preco (number, em reais).
// Mostra o nome num título (<h3>) e o preço via <PrecoEtiqueta />.
import PrecoEtiqueta from "./PrecoEtiqueta";

export default function CardProduto({ nome, preco }) {
  return (
    <article>
      <h3>{nome}</h3>
      <PrecoEtiqueta valor={preco} />
    </article>
  );
}
