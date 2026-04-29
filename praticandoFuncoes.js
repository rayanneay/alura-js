//Criando funcao que calcula o fatorial de um numero usando recursao

// const fatorial = function f(num) {
//     if (num === 0 || num === 1) return 1;
//     return num * f(num - 1);
// }
// console.log(fatorial(5));
// console.log(fatorial(2));
//---------------------------------------------
//Arrow functions - sao sempre anonimas

// const soma = (num1, num2) => {
//     console.log(num1 + num2);
// }
//---------------------------------------------
// const boasVindas = nome => `Olá, ${nome}`

//Callbacks
//Criando função que faça operações matemtáticas entre 2 valores (soma e multiplicação)

// function soma(a, b) { return a + b};
// function multiplicacao (a, b) {return a * b};

// function calcula (fnOperacao, valorA, valorB) {
//     return fnOperacao(valorA, valorB);
// }

// console.log(calcula(soma, 5, 5));
// console.log(calcula(multiplicacao, 5, 5));

console.log(`Bem vindo ao Praticando JS: Funções!`);
//01
console.log(`Atividade 01 - Contagem de números`);
function saudacao(nome = "") {
  if (nome) {
    console.log(`Olá, ${nome}! Bem-vindo(a)!`);
  } else {
    console.log(`Olá! Bem-vindo(a)!`);
  }
}
saudacao(`Anne`);
saudacao();

//02
console.log(`Atividade 02 - Calculando desconto`);
function calcularDesconto(precoOriginal, porcentagemDesconto) {
  return precoOriginal - (precoOriginal * porcentagemDesconto) / 100;
}
console.log(calcularDesconto(100, 90));

//03
console.log(`Atividade 03 - Calculando a média de duas notas`);
const calcularMedia = (num1, num2) => {
  return (num1 + num2) / 2;
};
console.log(calcularMedia(10, 5));

//04
console.log(`Atividade 04 - Verificando se um número é par ou ímpar`);
const verificarParidade = (num4) => {
  if (num4 % 2 == 0) {
    console.log(`Par.`);
  } else {
    console.log(`Ímpar`);
  }
};
verificarParidade(10);

//05
console.log(`Atividade 05 - Cálculo de frete por distância`);
function calcularFrete(distancia) {
  if (distancia > 20) {
    return `20`;
  } else if (distancia > 5.1) {
    return distancia * 0.5;
  } else {
    return 5;
  }
}
console.log(calcularFrete(3));
console.log(calcularFrete(22));
console.log(calcularFrete(15));

//06
console.log(`Atividade 06 - Mensagem pós-processamento`);
function processarPedido(nome, tipoCliente, callback) {
  console.log(`Processando o pedido de ${nome}...`);
  callback(nome, tipoCliente);
}
function mensagemPersonalizada(nome, tipo) {
  if (tipo === "vip") {
    console.log(
      `Obrigado pela preferência, ${nome}! Você ganhou frete grátis.`,
    );
  } else if (tipo === "novo") {
    console.log(`Bem-vindo(a), ${nome}! Aproveite um cupom de boas-vindas.`);
  } else {
    console.log(`Obrigado pela sua compra, ${nome}!`);
  }
}

processarPedido(`Ana`, `vip`, mensagemPersonalizada);

//07
// console.log(`Atividade 07 - Mensagem com atraso`);
// function responderUsuario(nome, callback) {
//     console.log(`Processando sua pergunta...`);
//     setTimeout(() => {
//         callback(nome);
//     }, 3000);
// }
// function mostrarResposta(nome) {
//     console.log(`Olá, ${nome}! Aqui está a respota para a sua dúvida.`);
// }

// responderUsuario(`Camila`, mostrarResposta);

//08
console.log(`Atividade 08 - Avaliando a pontuação de um usuário`);
function avaliarDesempenho(pontuacao, callback) {
  let status = ``;
  if (pontuacao >= 70) {
    status = `aprovado`;
  } else if (pontuacao >= 50) {
    status = `reforço`;
  } else {
    status = `reprovado`;
  }
  callback(pontuacao, status);
}
function gerarMensagem(pontuacao, status) {
  if (status == `aprovado`) {
    console.log("Parabéns! Você foi aprovado!");
  } else if (status == `reforço`) {
    console.log("Atenção! Você precisa de reforço.");
  } else {
    console.log("Infelizmente, você foi reprovado. Tente novamente.");
  }
}
avaliarDesempenho(82, gerarMensagem);

//09
console.log(`Atividade 09 - Classificador de consumo elétrico`);

const nomeAparelho = "Geladeira";

function calcularConsumo(potencia, horasPorDia) {
  return (potencia * horasPorDia * 30) / 1000;
}

function classificarConsumo(consumo) {
  if (consumo < 50) {
    return `Baixo consumo.`;
  } else if (consumo < 200) {
    return `Consumo moderado.`;
  } else {
    return `Alto consumo.`;
  }
}

function exibirResumo(nomeAparelho, consumo, classificacao) {
  console.log(
    `${nomeAparelho} tem consumo de ${consumo.toFixed(1)}kWh/mês e é classificada como ${classificacao}`,
  );
}

const consumo = calcularConsumo(150, 4);
const classificacao = classificarConsumo(consumo);
exibirResumo(nomeAparelho, consumo, classificacao);

//10
// console.log(`Atividade 10 - Sistema de sorteio com avaliação de participantes`);

// const participante = [
//   { nome: "Laura", pontuacao: 92 },
//   { nome: "Pedro", pontuacao: 67 },
//   { nome: "Clara", pontuacao: 44 }
// ];
// function sorteioParticipante(lista) { //cria função
//     const indice = Math.floor(Math.random() * lista.length); //quantidade de elementos da lista sao sorteados
//     return lista[indice]; //devolve o numero do array sorteado
// }
// function classificaPontuacao(pontuacao) {
//     if(pontuacao > 80) {
//         return `Parabéns, você foi premiado!`;
//     } else if (pontuacao > 49) {
//         return `Você quase conseguiu! Fique de olho nos próximos sorteios.`;
//     } else {
//         return `Infelizmente, não foi dessa vez.`;
//     }
// }
// function exibirResultado(participante) {
//     console.log(`Sorteando...`);
//     setTimeout(function() {
//         console.log(`Participante: ${participante.nome}`);
//         console.log(`Pontuação: ${participante.pontuacao}`);
//         console.log(classificaPontuacao(participante.pontuacao));
//     }, 2000);
// }

// function realizarSorteio(lista) {
//     const sorteado = sorteioParticipante(lista);
//     exibirResultado(sorteado);
// }

// realizarSorteio(participante);

//11
console.log(`Atividade 11 - Contagem regressiva recursiva`);
const contagemRegressiva = function contagemRegressiva(num) {
  if (num === 0) {
    console.log(`Lançar!`);
    return;
  }
  console.log(num);
  contagemRegressiva(num - 1);
};

contagemRegressiva(10);

// const fatorial = function f(num) {
//     if (num === 0 || num === 1) return 1;
//     return num * f(num - 1);
// }
// console.log(fatorial(5));
// console.log(fatorial(2));
