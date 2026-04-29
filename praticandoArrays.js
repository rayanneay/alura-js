console.log(`Bem vindo ao Praticando JS: Arrays!`);
//01
console.log(`Atividade 01 - Acessando e modificando elementos de um array`);
const listaDeCompras = ['arroz', 'feijão', 'macarrão', 'tomate'];

console.log(`Segundo item da lista: ${listaDeCompras[1]}`);

listaDeCompras.push(`fruta`);
console.log(listaDeCompras);

//02
console.log(`Atividade 02 - Percorrendo listas com for`);
const despesas = [120, 80, 45.5, 200, 60];
let somaDespesas = 0;
for (let i = 0; i < despesas.length; i++) {
    somaDespesas += despesas[i];
}
console.log(somaDespesas);

//03
console.log(`Atividade 03 - Exibindo nomes com for...of`);
const estudantes = ['Carla', 'João', 'Marina', 'Lucas', 'Beatriz'];
for (const estudante of estudantes) {
    console.log(`Estudante: ${estudante}`);
}

//04
console.log(`Atividade 04 - Exibindo mensagens com forEach()`);
const mensagens = ['Pedido confirmado', 'Pagamento aprovado', 'Produto enviado'];
mensagens.forEach((mensagem) => {
    console.log(`Notificação: ${mensagem}`);
})

//05
console.log(`Atividade 05 - Adicionando e removendo itens de uma lista`);
const tarefas = ['Estudar', 'Lavar roupa', 'Fazer compras'];

//Adicionando
tarefas.push(`Pagar boletos`);
console.log(tarefas);

//Removendo ultimo itens
tarefas.pop();
console.log(tarefas);

//06
console.log(`Atividade 06 - Clonando um array`);
const pedidos = ['camiseta', 'calça', 'tênis'];

console.log(`Mostrando o array inicial:${pedidos}`);

const clonePedidos = [...pedidos];
clonePedidos.push(`boné`);

console.log(pedidos);
console.log(clonePedidos);

//07 -------
console.log(`Atividade 07 - Buscando itens em uma lista`);
const livros = ['Dom Casmurro', 'O Cortiço', 'Capitães da Areia', 'Iracema'];
const livroProcurado = 'O Cortiço';

if (livros.indexOf(livroProcurado) !== -1) {
  console.log(`O livro "${livroProcurado}" está disponível.`);
} else {
  console.log(`O livro "${livroProcurado}" não foi encontrado.`);
}

//08
console.log(`Atividade 08 - Transformando dados com map()`);
const precos = [100, 80, 50, 120];
const precoDesconto = precos.map((precos) => {
    return precos * 0.90;
});
console.log(precoDesconto);

//09 ---- 
console.log(`Atividade 09 - Filtrando valores`);
const participantes = [
  { nome: 'Ana', idade: 17 },
  { nome: 'Bruno', idade: 22 },
  { nome: 'Carla', idade: 19 },
  { nome: 'Daniel', idade: 15 },
  { nome: 'Eduarda', idade: 25 }
];
const autorizados = participantes.filter(function(p) {
    if (p.idade >= 18){
        console.log(`Acesso liberado para: ${p.nome}`);
    } else {
        return false;
    }
});
const aprovados = autorizados.map(function(p) {
  return p.nome;
});

console.log("Lista de aprovados:", aprovados);

//10
console.log(`Atividade 10 - Painel de controle de produtos`);
const produtos = [
  { nome: 'Notebook', preco: 2500, quantidadeVendida: 75 },
  { nome: 'Mouse', preco: 100, quantidadeVendida: 180 },
  { nome: 'Teclado', preco: 150, quantidadeVendida: 125 },
  { nome: 'Monitor', preco: 900, quantidadeVendida: 95 }
];

let relatorio = ''; 
let produtosMaisVendidos = ''; 
 
let totalPorProduto = ''; 
 
const maisLucrativo = { nome: '', totalVendas: 0 }; 
 
produtos.forEach(prod => { 
 
  const totalVendidoProduto = prod.preco * prod.quantidadeVendida; 
 
  relatorio += `Produto: ${prod.nome} | Preço: ${prod.preco} | Quantidade vendida: ${prod.quantidadeVendida}\n`; 
 
  if (prod.quantidadeVendida > 100) { 
 
    produtosMaisVendidos += `${prod.nome}\n` 
 
  } 
 
  totalPorProduto += `${prod.nome}: R$ ${totalVendidoProduto}\n`; 
 
  if (totalVendidoProduto > maisLucrativo.totalVendas) { 
 
    maisLucrativo.nome = prod.nome; 
 
    maisLucrativo.totalVendas = totalVendidoProduto; 
 
  }  
 
}) 
 
console.log('Relatório de produtos vendidos:'); 
 
console.log(relatorio); 
 
console.log('Produtos com alto volume de vendas (> 100 unidades):'); 
 
console.log(produtosMaisVendidos); 
 
console.log('Total de vendas por produto:'); 
 
console.log(totalPorProduto); 
 
console.log('Produto mais lucrativo:'); 
 
console.log(`${maisLucrativo.nome} com R$ ${maisLucrativo.totalVendas} em vendas.`);