// App — monta a página da Loja Virtual compondo todos os componentes.
import Cabecalho from "./Cabecalho";
import Logo from "./Logo";
import SeloFreteGratis from "./SeloFreteGratis";
import BarraBusca from "./BarraBusca";
import FiltroPreco from "./FiltroPreco";
import CardProduto from "./CardProduto";
import TagCategoria from "./TagCategoria";
import Avaliacao from "./Avaliacao";
import SeletorQuantidade from "./SeletorQuantidade";
import BotaoAdicionarCarrinho from "./BotaoAdicionarCarrinho";
import Acordeao from "./Acordeao";
import Abas from "./Abas";
import FormularioNewsletter from "./FormularioNewsletter";
import Rodape from "./Rodape";
import "./App.css";

const produtos = [
  { id: 1, nome: "Fone Bluetooth", preco: 199.9, nota: 4, categoria: "Eletrônicos" },
  { id: 2, nome: "Camiseta Básica", preco: 49.9, nota: 5, categoria: "Vestuário" },
  { id: 3, nome: "Caneca Térmica", preco: 79.5, nota: 3, categoria: "Casa" },
];

export default function App() {
  function adicionarAoCarrinho(nome) {
    console.log("Adicionado ao carrinho:", nome);
  }
  function filtrarPorPreco(faixa) {
    console.log("Filtro de preço:", faixa);
  }
  function inscreverNewsletter(email) {
    console.log("Newsletter:", email);
  }

  return (
    <div className="loja">
      <Cabecalho />
      <SeloFreteGratis />

      <section className="vitrine-topo">
        <Logo />
        <BarraBusca />
        <FiltroPreco onFiltrar={filtrarPorPreco} />
      </section>

      <main>
        <h2>Produtos em destaque</h2>
        <ul className="grade-produtos">
          {produtos.map((p) => (
            <li key={p.id} className="item-produto">
              <CardProduto nome={p.nome} preco={p.preco} />
              <TagCategoria categoria={p.categoria} />
              <Avaliacao nota={p.nota} />
              <SeletorQuantidade />
              <BotaoAdicionarCarrinho onAdicionar={() => adicionarAoCarrinho(p.nome)} />
            </li>
          ))}
        </ul>

        <Acordeao
          titulo="Política de trocas"
          conteudo="Você pode trocar qualquer produto em até 7 dias após o recebimento."
        />

        <Abas
          descricao="Loja virtual de demonstração para a aula de Teste de Sistemas."
          avaliacoes="Nota média dos clientes: 4 de 5 estrelas."
        />

        <FormularioNewsletter onInscrever={inscreverNewsletter} />
      </main>

      <Rodape />
    </div>
  );
}
