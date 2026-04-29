console.log(
  `Boas vindas às atividades 4.0! Praticando for e while e do while.`,
);

//01
console.log(`Atividade 01 - Contador de 1 a 10`);
for (let counting = 0; counting <= 10; counting++) {
  console.log(`${counting}`);
}

//02
let soma2 = 0;
console.log(`Atividade 02 - Soma de 1 a 100`);
for (let number2 = 0; number2 <= 100; number2++) {
  soma2 = soma2 + number2;
}
console.log(`A soma de todos os números de 0 a 100 dá: ${soma2}`);

//03
console.log(`Atividade 03 - Tabuada personalizada`);
let number3 = 10;
let result3 = 0;
for (let i = 1; i <= 10; i++) {
  result3 = number3 * i;
  console.log(`${number3} x ${i} = ${result3}`);
}

//04
console.log(`Atividade 04 - Contagem regressiva`);
let number4 = 10;
while (number4 > 0) {
  console.log(`${number4}`);
  number4--;
}
console.log(`Contagem finalizada!`);

//05
//console.log(`Atividade 05 - Receber números até digitar 0`);
let numeroDigitado;
let quantidade = 0;
let repeticoes = 0;
do {
  if (repeticoes == 0) {
    number5 = 5;
  } else if (repeticoes === 1) {
    numeroDigitado = 10;
  } else {
    numeroDigitado = 0;
  }

  if (numeroDigitado !== 0) {
    quantidade++;
  }

  repeticoes++;
} while (numeroDigitado !== 0);

console.log("Total de números digitados: " + quantidade);

//06
console.log(`Atividade 06 - Jogo do número secreto`);
let numeroSecreto = 10;
let numeroAdvinhado = 10;
for (let i = 0; i <= 3; i++) {
  if (numeroAdvinhado == numeroSecreto) {
    console.log(`Acertou!`);
    break;
  } else {
    console.log(`Tente novamente.`);
  }
}
if (numeroAdvinhado !== numeroSecreto) {
  console.log(`Acabou as tentativas. Fim de jogo.`);
}

//07
console.log(`Ativdade 07 - Idade ao longo dos anos`);
let anoNascimento = 2002; 
let anoAtual = 2026; 

for (let ano = anoNascimento; ano <= anoAtual; ano++) { 
    console.log("Em " + ano + " você tinha " + (ano - anoNascimento) + " anos."); 
} 

//08
console.log(`Atividade 08 - Listando números pares`);
for (let number8 = 0; number8 <= 50; number8++) {
  if (number8 % 2 == 0) {
    console.log(`${number8}`);
  }
}

//09
console.log(`Atividade 09 - Contar múltiplos de 3 entre 1 e 100`);
for (let number9 = 0; number9 <= 100; number9++) {
  if (number9 % 3 == 0) {
    console.log(`${number9}`);
  }
}

//10
console.log(`Atividade 10 - Menu com repetição`);
let opcao10 = 3;
do {
  console.log(`1 - Ver saldo`);
  console.log(`2 - Fazer depósito`);
  console.log(`3 - Sair`);
} while (opcao10 != 3);
