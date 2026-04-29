//Estrutura do array
const frutas = [` Uva`, ` Banana`, ` Kiwi`, ` Maçã`, ` Morango`];
//uva está na posição 0
// morango = 4
console.log(`${frutas}`);

//puxando uma fruta
console.log(`Primeira fruta da lista: ${[frutas[0]]}`);
//puxando a ultima fruta
console.log(`Ultima fruta da lista: ${[frutas[4]]}`);
//outro método de puxar o último item
console.log(`Ultima fruta: ${[frutas[frutas.length -1]]}`);

//mostrando o total de items(tamanho) do array
console.log(`Total de frutas: ${[frutas.length]}`);

//adicionando mais um item no array
frutas.push(`Melancia`);
console.log(`Total de frutasdepois de adicionar melancia: ${[frutas.length]}`);


//percorrendo todos os valores
for(let i = 0; i < frutas.length; i++) {
    console.log(`Percorrendo todos os valores:`);
    console.log(`índice: ${i}`);
    console.log(frutas[i]);
}

console.log(`Usando for each:`);
frutas.forEach((valor, indice) => {
    console.log(`Índice: ${indice} ${valor}`);
})

console.log(`Usando for of:`);
for (const fruta of frutas) {
    console.log(`fruta da vez: ${fruta}`);
}

//removendo item do array
//a partir da posição x, remover x itens
frutas.splice(2,1)
console.log(frutas)