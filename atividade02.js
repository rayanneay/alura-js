console.log(`Boas vindas às atividades 2.0!.`);
//01
console.log(`Atividade 01 - verificacao de maioridade`);
let idade = 12;
const souMaiorIdade = idade >= 18;
console.log(`Sou maior de idade? ${souMaiorIdade}`);
//02
console.log(`Atividade 02 - situacao do aluno`);
let notaUm = 10;
let notaDois = 7;
let media = (notaUm + notaDois) / 2;
console.log(`A média do aluno é de:${media}.`);
//03
console.log(`Atividade 03 - simulacao de troco`);
let valorCompra = 35.9;
let valorPago = 50;
let valorTroco = valorPago - valorCompra;
console.log(`O valor do troco é de $${valorTroco}.`);
//04
console.log(`Atividade 04 - validacao de senha`);
let senhaUm = 128945;
let senhaDois = 223478;
let verifica = senhaUm == senhaDois;
console.log(`A senha digitada é igual? ${verifica}`);
//05
console.log(`Atividade 05 - controle de faltas`);
let totalAulas = 200;
let totalFaltas = 40;
let totalFaltou = (totalFaltas * 100) / totalAulas;
let controleFaltas = totalFaltou > 25;
console.log(`A porcentagem de faltas é de ${totalFaltou}%.`);
console.log(`O alundo ultrapassou o limite de faltas?${controleFaltas}`);
//06
console.log(`Atividade 06 - verificacao de login`);
let temLogin = true;
let temSenha = true;
console.log(`${temLogin == temSenha} `);
//07
console.log(`Atividade 07 - valor negado`);
let disponivel = true;
console.log(`${!disponivel}`);
//08
console.log(`Atividade 08 - condições compostas`);
let numeroUm = 10;
let numeroDois = 15;
let iguais = numeroUm === numeroDois;
let pares = numeroUm && numeroDois % 2 === 0;
console.log(
  `Os números são iguais? ${iguais}. Os números são pares? ${pares}.`,
);
//09
console.log(`Atividade 09 - calculadora de operações`);
let resultado = 120 * 0.15;
console.log(`15% de 120 é: ${resultado}`);
//10
console.log(`Atividade 10 - ordem de operações`);
resultado = 2 + 3 * 5;
console.log(
  `O resultado é ${resultado} e a multiplicação sempre é feita antes da soma por causa de regra, então o valor não seria 25.`,
);
