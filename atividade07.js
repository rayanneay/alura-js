console.log(`Boas vindas às atividades 7.0!`);
//01
console.log(`Atividade 01 - Criando um objeto pessoal`);
const me = {
    nome: `rayanne`,
    idade: 23,
    profissao: `estudante`
}
console.log(me);
//02
console.log(`Atividade 02 - Acessando propriedades`);
console.log(me.nome);
//03
console.log(`Atividade 03 - Atualizando valores`);
me.idade = 24;
console.log(me.idade);
//04
console.log(`Atividade 04 - Adicionando nova propriedade`);
me.cidade = `toledo`;
console.log(me.cidade);
//05
function saudacao(pessoa) {
    return `Olá! meu nome é ${pessoa.nome}, tenho ${pessoa.idade} anos e sou ${pessoa.profissao}.`;
} console.log(saudacao(me));
//06
console.log(`Atividade 06 - Lista de pessoas`);

const pessoa3 = {
    nome: `silvio`,
    idade: 64
}
const chamada = [{nome: `gilberto`, idade: 53}, {nome: `roberto`, idade: 16}, {nome: `silvio`, idade: 64}];
console.log(chamada);
//07
console.log(`Atividade 07 - Filtrando maiores de idade`);
for (let p of chamada) {
    if (p.idade >= 18) {
        console.log(`${p.nome} é maior de idade.`);
    }
}
//08
console.log(`Atividade 08 - Objeto com método`);
const usuario = {
    nome: `vinicius`,
    saudacao: function() {
        console.log(`Olá, eu sou ${usuario.nome}`);
    }
};
usuario.saudacao();
//09
console.log(`Atividade 09 - Listando propriedades com for...in`)
for(const chave in me) {
    console.log('Chave: ', chave);
    console.log('Valor: ', me[chave]);
}
//10
console.log(`Atividade 10 - Cálculo de compra`);
const produto = {
    preco: 10,
    quantidade: 3
}
let valorTotal = produto.preco * produto.quantidade;
console.log(`${valorTotal}`);