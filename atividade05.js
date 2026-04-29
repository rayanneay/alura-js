console.log(
  `Boas vindas às atividades 5.0! Praticando callbacks, arrow funcio.`,
);

//01
console.log(`Atividade 01 - Função de saudação`);
function saudacao() {
  console.log(`Olá! Seja bem vindo(a)!`);
}
saudacao();
// 02
console.log(`Atividade 02 - Função com parâmetros`);
function apresentarPessoa(nome, idade) {
  console.log(`Olá! meu nome é ${nome} e tenho ${idade} anos.`);
}
apresentarPessoa(`Rodrigo`, `24`);
//03
console.log(`Ativdade 03 - Cálculo de IMC`);
function calcularIMC(peso, altura) {
  let imc = peso / (altura * altura);
  console.log(`Seu IMC é de: ${imc}`);
}
calcularIMC(75, 1.54);
//04
console.log(`Atividade 03 - Verificar aprovação`);
function verificarAprovacao(nota) {
  if (nota >= 7) {
    console.log(`Aprovado.`);
  } else {
    console.log(`Reprovado`);
  }
}
verificarAprovacao(8);
//05
console.log(`Atividade 05 - Par ou ímpar`);
function ehPar(numero) {
  if (numero % 2 == 0) {
    console.log(`O número é par`);
  } else {
    console.log(`O número é impar`);
  }
}
ehPar(9);
//06
console.log(`Atividade 06 - Função soma`);
//
//function valorSoma(numero1, numero2) {
//  return numero1 + numero2;
//}
//
//const readline = require(`readline`);
//
//const rl = readline.createInterface({
//  input: process.stdin,
//  output: process.stdout,
//});
//
//rl.question(`Insira o valor do primeiro numero:`, (n1) => {
//  rl.question(`Insira o valor do segundo numero:`, (n2) => {
//    const resultado = valorSoma(Number(n1), Number(n2));
//
//    console.log(`O valor da soma é ${resultado}`);
//
//    rl.close();
//  });
//});
//07 
console.log(`Atividade 07 - Reutilizando código`);
//function calcularTroco(valorCompra, valorPago) {
//    return valorPago - valorCompra;
//}
//const readline = require(`readline`);
//const rl = readline.createInterface({
//    input: process.stdin,
//    output: process.stdout,
//});
//rl.question(`Insira o valor da compra:`, (preco) => {
//   rl.question(`Insira o valor pago:`, (pago) => {
//        const troco = calcularTroco(Number(preco), Number(pago));
//
//        console.log(`O valor do troco é de R$${troco}`);
//
//       rl.close();
//    });
//});
//09
console.log(`Atividade 09 - Callback simples`);
function executarAcao(acao) {
    acao();
}
executarAcao(function() {
    console.log(`Executando ação!`);
})
