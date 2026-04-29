// Estrutura do objeto

//let pessoa = {
//    nome: 'Ana', //propriedade
//    idade: 26,
//    temCarteira: true
//}
//pessoa.sobrenome = 'Torres'
//console.log(`Nome: ${pessoa.nome}.`);
//console.log(`Sobrenome: ${pessoa.sobrenome}.`);

const livro = {
    titulo: `O Hobbit`,
    autor: `J. R. R. Tolkien`,
    paginas: 320
}

livro.publicado = true;
livro.idiomas = [
    `Ingles`, `Portugues`, `Espanhol`
]
livro.idiomas.push(`Mandarim`);
livro.idiomas.push(`Frances`);

console.log(`Livro antes:`, livro);

delete livro.paginas

console.log(`Livro depois:`, livro);
