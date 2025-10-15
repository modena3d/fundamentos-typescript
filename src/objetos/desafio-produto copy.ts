/*
    Versão #1
    ----------------------------------------------
    1. Criar uma interface Produto
        - id, nome, preco, marca
    2. Criar vários produtos e armazenar em um array
    3. Laço em todos os produtos
    4. Calcular valor total de todos os produtos
*/

import { MeusItemCarrinho } from "./ItensCarrinho";
import { MeusProdutos } from "./Produtos";

let meusCatalogos: MeusProdutos[] = [
  { id: 1, nome: "Caneta", preço: 2.99, marca: "BIC" },
  { id: 2, nome: "Caderno", preço: 15.99, marca: "Poly" },
  { id: 3, nome: "Lápis", preço: 1.99, marca: "Faber" },
  { id: 4, nome: "Borracha", preço: 0.89, marca: "Faber" },
  { id: 5, nome: "Pasta", preço: 13.00, marca: "Zulin" },
  { id: 6, nome: "Livro", preço: 30.00, marca: "Zapata" }
]
let valorTotal: number = 0;

meusCatalogos.forEach(element => {
  return valorTotal += element.preço;

});

console.log(`O Valor total dos Produtos: R$ ${valorTotal}`);


/*
    Versão #2
    ----------------------------------------------
    1. Criar uma interface Produto
        - id, nome, preco, marca
    2. Criar uma interface ItemCarrinho
        - produto, quantidade
    3. Criar vários produtos e armazenar em um array
    4. Criar vários itens e armazenar em um array
    5. Laço para cada item...
        - multiplicar a quantidade pelo preço do produto
    6. Calcular o valor total de todos os itens do carrinho
*/

const meuCarrinho: MeusItemCarrinho[] = [
  { meuProduto: meusCatalogos[2], quantidades: 5 },
  { meuProduto: meusCatalogos[4], quantidades: 8 },
  { meuProduto: meusCatalogos[1], quantidades: 2 },
  { meuProduto: meusCatalogos[3], quantidades: 1 }
]

const totaisItensCarrinho = meuCarrinho.map(item => {
  return item.meuProduto.preço * item.quantidades;
})

console.log(totaisItensCarrinho);

let totaldoCarrinho = 0;

for (let itemTotal of totaisItensCarrinho) {
  totaldoCarrinho += itemTotal;
}

console.log(`O Valor total dos Carrinho: R$ ${totaldoCarrinho}`);
