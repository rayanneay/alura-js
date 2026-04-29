console.log(`Boas vindas às atividades 3.0!.`);
//01
console.log(`Atividade 01 - verificacao de maioridade para comprar bebida`);
let idade = 20;
if (idade < 18) {
  console.log(`Venda proibida para menores de 18 anos`);
} else {
  console.log(`Pode comprar bebida alcóolica.`);
}
//02
console.log(`Atividade 02 - Saudação de acordo com a hora`);
let horaAtual = 10;
if (horaAtual > 6 && horaAtual < 12) {
  console.log(`Bom dia!`);
} else if (horaAtual > 12 && horaAtual < 18) {
  console.log(`Boa tarde!`);
} else {
  console.log(`Boa noite!`);
}
//03
console.log(`Atividade 03 - Verificação de número positivo ou negativo`);
let number = 0;
if (number > 0) {
  console.log(`O número é positivo.`);
} else if (number == 0) {
  console.log(`O número é zero.`);
} else {
  console.log(`O número é negativo.`);
}
//04
console.log(`Atividade 04 - Conversão de nota em conceito`);
let nota = 7;
if (nota >= 9 && nota <= 10) {
  console.log(`Nota A`);
} else if (nota >= 8) {
  console.log(`Nota B`);
} else if (nota >= 6) {
  console.log(`Nota C`);
} else if (nota >= 5) {
  console.log(`Nota D`);
} else {
  console.log(`Nota E`);
}
//05
console.log(`Atividade 05 - Número par ou ímpar com ternário`);
let number1 = 3;
number1 % 2 == 0
  ? console.log(`O número é par.`)
  : console.log(`O número é impar`);
//06
console.log(`Atividade 06 - Menu com switch-case`);
let opcao = 1
switch (opcao) {
  case 1:
    console.log(`Opcao selecionada - Cadastrar`);
    break;
  case 2:
    console.log(`Opcao selecionada - Listar`);
    break;
  default:
    console.log(`Saindo do programa.`);
    break;
}
//07
console.log(`Atividade 07 - Validação de campo obrigatório`);
let userEmail = '';
if (userEmail == '') { 
  console.log(`Preencha o campo de e-mail.`);
} else {
  console.log(`E-mail válido.`)
}
//08
console.log(`Atividade 08 - Validação de senha segura`);
let password = 221
let validPassword = true;
if (validPassword) {
  console.log(`Senha válida.`);
} else {
  console.log(`Senha muito curta.`);
}
//09
console.log(`Atividade 09 - Compra com saldo`);
let saldoDisponivel = 10
let valorCompra = 30
if (saldoDisponivel > valorCompra) {
  console.log(`Compra aprovada.`);
} else {
  console.log(`Saldo insuficiente.`);
}
//10
console.log(`Atividade 10 - Validação de formulário completo`);
let name1 = 'mimi';
let email1 = 'mimi@gmail.com'
let idade1 = 23;
let formularioValido = true

if (formularioValido) {
  console.log(`Formulário enviado com sucesso.`);
} else {
  console.log(`Por favor, preencher os campos corretamente.`);
}