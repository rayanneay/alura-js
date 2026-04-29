const agora = new Date () //ISO 8601
console.log(agora)

//Pegando apenas o ano:
console.log(`Ano: ${agora.getFullYear()}.`);

//O mes no JS vai de 0 a 11 ao inves de 1 a 12, entao:
console.log(`Mês 0-11: ${agora.getMonth()}.`);

//Pegando apenas o dia:
console.log(`Dia: ${agora.getDate()}.`);

//Pegando a hora:
console.log(`Hora: ${agora.getHours()}`);

//Pegando por data
const nascimento = new Date (`2002-12-10T15:45:00.000Z`);
console.log(nascimento);

//Pegando a localização para utilizar a data da maneira local
console.log(`Data formatada (BR): ${nascimento.toLocaleDateString(`pt-BR`)}`);
console.log(`Data formatada (BR): ${nascimento.toLocaleDateString(`en-US`)}`);