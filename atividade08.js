console.log(`Boas vindas às atividades 8.0!.`);
//01
console.log(`Atividade 01 - Destructuring em objetos`);
const perfil = {
    nome: `rayanne`,
    idade: 23,
    email: `rayanneyamaguchi@gmail.com`
}

const { nome, idade, email} = perfil

console.log(nome);
console.log(idade);
console.log(email);

//02
console.log(`Atividade 02 - Destructuring em arrays`);
const linguagem = [ `javascript`, `java`, `c`];
const [ling1, ling2, ling3] = linguagem;
console.log(ling1, ling2, ling3);

//03
console.log(`Atividade 03 - Rest operator em função`);
function somarTudo(...numeros) {
    let soma = 0;

    for(let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
    return soma;
}
console.log(somarTudo(1, 2, 3, 4));

//04
console.log(`Atividade 04 - Spread operator com arrays`);
const frutas = [`pitaya`, `abacaxi`, `goiaba`, `limão`];
const maisFrutas = [ `ameixa`, `pera`, `pêssego`, `coco`];
const todasAsFrutas = [...frutas, ...maisFrutas];
console.log(todasAsFrutas);

//05
console.log(`Atividade 05 - Spread operator com objetos`);
const dado15 = { nome: `Joanna`};
const dado25 = { idade: 29};
const dado35 = {...dado15, ...dado25};
console.log(dado35);

//06
console.log(`Atividade 06 - Função com parâmetro default`);
function saudacao(nome = `visitante`) {
    console.log( `Olá, ${nome}!`);
}
saudacao();
saudacao(`Will`);

//07
console.log(`Atividade 07 - Trabalhando com datas`);
const agora = new Date () //ISO 8601
console.log(`Data formatada (BR): ${agora.toLocaleDateString(`pt-BR`)}`);

//08

//09
function livro(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
}
const livro1 = new livro("Dom Casmurro", "Machado de Assis");
const livro2 = new livro("1984", "George Orwell");

console.log(livro1);
console.log(livro2);

//10
function livro10(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.descrever = function () {
    return "O livro " + this.titulo + " foi escrito por " + this.autor + ".";
  };
}

const livro00 = new livro10("O Hobbit", "J. R. R. Tolkien");
console.log(livro00.descrever());