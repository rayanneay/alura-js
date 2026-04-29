console.log(`Boas vindas à lista 01 de atividades de objetos!`);
//01
console.log(`Atividade 01`);
const livro = {
  titulo: "A seleção",
  autor: "Kiera Cass",
  anoPublicacao: 2010,
  genero: "Romance",
};
console.log(livro);

//02
console.log(`Atividade 02`);
let anoAtual = new Date().getFullYear();

livro.idadePublicacao = anoAtual - livro.anoPublicacao;

console.log(livro);

//03
console.log(`Atividade 03`);
console.log(`Detalhes do livro:`);
console.log(`Título: ${livro.titulo}`);
console.log(`Autor: ${livro.autor}`);
console.log(`Ano de publicação: ${livro.anoPublicacao}`);
console.log(`Gênero: ${livro.genero}`);
console.log(`Idade de publicação: ${livro.idadePublicacao} anos.`);

//04
console.log(`Atividade 04`);
livro.avaliacao = null;

console.log(livro);

const novaAvaliacao = {
  nota: 5,
  comentario: "Ótimo",
};
console.log(livro);

if (livro.avaliacao === null) {
  livro.avaliacao = novaAvaliacao;
} else {
  console.log(`Este livro já possui uma avaliação.`);
}
console.log(livro);

//05
console.log(`Atividade 05`);
livro.genero = 'Aventura';

console.log(livro);

//06
console.log(`Atividade 06`);
delete livro.avaliacao;

console.log(livro);