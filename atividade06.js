console.log(`Boas vindas às atividades 6.0!`);
//01
console.log(`Atividade 01 - Lista de nomes`);
const nomes = [` ana`, ` julia`, ` fernanda`, ` maria`];

console.log(`Usando for of:`);
for (const nome of nomes) {
    console.log(`${nome}`);
}
//02
console.log(`Atividade 02 - Adiciona e remover itens`);
const frutas = [` goiaba`, ` melão`, ` laranja`, ` morango`, ` banana`];

console.log(`Mostrando o array:${frutas}`);


frutas.push(` caqui`);
console.log(`${frutas}`);

frutas.splice(0,1);
console.log(`${frutas}`);

//03
console.log(`Atividade 03 - Contar itens do array`);
const cidades = [` Vancouver`, ` Montreal`, ` Victoria`, ` Toronto`];
console.log(`Total de cidades no array: ${cidades.length}`);

//04
console.log(`Atividade 04 - Somar todos os números`);
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let soma = 0;

for(let i = 0; i < numeros.length; i++) {
    soma += numeros[i];
}
console.log(`Soma total:` + soma);

//05
console.log(`Atividade 05 - Média de notas`);
const notas = [8, 8, 9, 10];

let soma5 = 0;
let media5 = 0;

for(let i = 0; i < notas.length; i++) {
    soma5 += notas[i];
}
media5 = soma5 / notas.length

if (media5 >= 7) {
    console.log(`Aprovado.`);
} else {
    console.log(`Reprovado.`);
}
//06
console.log(`Atividade 06 - Mensagens personalizadas com forEach`);
const nomes6 = [`gabriel`, `rafael`, `lucas`, `joao`];
console.log(`Usando for each:`);
nomes6.forEach((valor) => {
    console.log(`Olá, ${valor}.`);
})
//07
console.log(`Aitivdade 07 - Descontos com map`);
const preco = [100, 200, 300, 400, 500];
const precodesconto = preco.map((preco) => {
    return preco * 0.90;
})
console.log(`O valor dos itens com 10% de desconto é de: R$${precodesconto}.`);
//08
console.log(`Atividade 08 - Filtrar valores altos`);
const idades =  [12, 16, 19, 23, 24, 27];
const maiorDeIdade = idades.filter((idade) => {
    return idade > 18; 
})
console.log(`Maiores de idade da lista são: ${maiorDeIdade}`);
//09
console.log(`Atividade 09 - Simulando carrinho de compras`);
const precoCarrinho = [20, 25, 17, 39];

let precoTotal = 0;
let precoDesconto = 0;

for(let i = 0; i < precoCarrinho.length; i++) {
    precoTotal += precoCarrinho[i];
}
precoDesconto = precoTotal * 0.80;

console.log(`O valor total da compra com 20% de desconto fica em: R$${precoDesconto}.`);

//10
console.log(`Atividade 10 - Lista de tarefas`);
const tarefas = [`Limpar mesa`, `Lavar roupa`, `Desinfetar panos`];
const concluida = [true, false, true];

let tarefasPendentes = tarefas.filter(function(tarefa, index) {
    return concluida[index] === false;
});
console.log(`Tarefas pendentes: ${tarefasPendentes}`);
