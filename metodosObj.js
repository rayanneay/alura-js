const pessoa = {
    nome: 'Vinicios',
    idade: 37,
    pets: ['Luke'],
    nacionalidade: 'Brasileiro'
}
// for in é exclusivo de objetos
for(const chave in pessoa) {
    console.log('Chave: ', chave);
    console.log('Valor: ', pessoa[chave]);
}
const chaves = Object.keys(pessoa);
console.log('Chaves:', chaves);
const valores = Object.values(pessoa);
console.log('Valores:', valores);
const entradas = Object.entries(pessoa);
console.log('Entradas (chave/valor):', entradas);