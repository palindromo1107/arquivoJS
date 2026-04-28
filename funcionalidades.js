
const numeros = [1, -4, 12, 0, -3, 29, -150];

let numerospositivos = numeros.filter((numero) => numero >= 0);

console.log(numerospositivos);

let total = numerospositivos.reduce((total, valor) => total + valor, 0);

console.log(total);

const num = [10, 10, 10, 10];

let media = num.reduce((total, valor) => total + valor, 0) / num.length;

console.log(media);

const produtos = [
  { id: 1, nome: "camisa", preco: 0, qtd: 2 },
  { id: 2, nome: "tenis", preco: 150, qtd: 1 },
  { id: 3, nome: "camisa", preco: 50, qtd: 3 },
  { id: 4, nome: "bone", preco: 30, qtd: 1 },
];

const relatorio = produtos
  .filter((produto) => produto.preco > 0)
  .reduce(
    (acumulador, produto) => {
      acumulador.totalItens += produto.qtd;
      acumulador.totalValor += produto.preco * produto.qtd;
      acumulador.produtos += produto.nome;

      return acumulador;
    },
    {
      totalItens: 0,
      totalValor: 0,
      produtos: new Set(),
    }
  );

const input = [
  ["a", "b", "c"],
  ["c", "d", "f"],
  ["d", "f", "g"],
];

input.flat().reduce((acumulador, valorAtual) => {
  if (acumulador[valorAtual]) {
    acumulador[valorAtual] += 1;
  } else {
    acumulador[valorAtual] = 1;
  }

  return acumulador;
}, {});
