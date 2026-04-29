let rodrigo1 = {
    nome: `Rodrigo`,
    idade: 23,
    profissao: `gastrologo`
}

//Usando Spread
const rodrigo2 = {...rodrigo1};

rodrigo2.idade = 24;

console.log(rodrigo1);
console.log(rodrigo2);

rodrigo1 = {
    ...rodrigo2,
    profissao: `barista`,
    possuiCNH: true
}
console.log(rodrigo1);

//Rest - separando uma propriedade das outras
const {nome, ...restante} = rodrigo1

console.log(nome);
console.log(restante);