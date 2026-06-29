// Cabecalho — topo da loja: título da marca e navegação.
// Sem props. Renderiza um <header> (papel "banner") com o título "Loja Virtual".
export default function Cabecalho() {
  return (
    <header>
      <h1>Loja Virtual</h1>
      <nav>
        <a href="#inicio">Início</a>
        <a href="#carrinho">Carrinho</a>
      </nav>
    </header>
  );
}
