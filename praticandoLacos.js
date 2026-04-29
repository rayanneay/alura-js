console.log(`Bem vindo ao Praticando JS: Laços!`);
//01
console.log(`Atividade 01 - Contagem de números`);
const numeroFinal = 7;

for(let i = 0; i <= numeroFinal; i++) {
    console.log(i);
}

//02
console.log(`Atividade 02 - Contagem regressiva`);
const contRegressiva = 10;

for(let i = contRegressiva; i > 0; i--) {
    console.log(i);
}
console.log(`Lançar!`);

//03
console.log(`Atividade 03 - Listando numeros pares`);
const numeroFinal03 = 10;

for (let i = 1; i <= numeroFinal03; i++) {
    if (i % 2 == 0 ) {
        console.log(i);
    }
}

//04
console.log(`Atividade 04 - Exibindo Caracteres`);
const senha = `Apolo04`;

for(let i = 0; i < senha.length; i++) {
    console.log(`Caracteres ${i + 1}: ${senha[i]}`);
}

//05
console.log(`Atividade 05 - Solicitando nomes até digitar "fim".`);
const entradas = [`Maria`, `Juliana`, `Heloisa`, `Patricia`, `fim`, `Lucia`];
let i = 0;

while (entradas[i] !== `fim`) {
    console.log(`Nome: ${entradas[i]}`);
    i++;
}

//06
console.log(`Atividade 06 - Verificando o acesso restrito`);
const numeroSecreto = 10;
let i6 = 0
while (i6 < numeroSecreto) {
    console.log([i6]);
    i6++
}
console.log(`Número proibido encontrado! Encerrando...`);

//07
console.log(`Atividade 07 - Somando os primeiros N números`);
const totalDias7 = 10;
let economia7 = 0;
for (let i = 1; i <= totalDias7; i++) {
    economia7 += i;
}
console.log(`Total economizado: R$${economia7}`);
//ou
const totalDias = 10;
let dia = 1;
let economia = 0;
 
do {
  economia += dia;
  dia++;
} while (dia <= totalDias);
 
console.log(`Total economizado: R$ ${economia}`);

//08
console.log(`Atividade 08 - Temporizador de aquecimento`);
const tempoMinimo = 5;
const temperaturaIdealAlcancadaEm = 3;
for(let i = 1; i <= tempoMinimo; i++) {
    console.log(`Aquecendo... segundo ${[i]}`);
    if (i == temperaturaIdealAlcancadaEm) {
        console.log(`Temperatura ideal atingida.`);
    }
}
console.log(`Tempo total de aquecimento: ${tempoMinimo}.`);

//09
console.log(`Atividade 09 - Registro de caixas processadas`);
const caixas = [10, -2, 23, -5, -2, 7, 9, 3, 2, 12];
let processadas = 0;

for(let i = 0; i < caixas.length; i++) {
    let valor = caixas[i];

    if (valor < 0) {
        console.log(`Caixa danificada, ignorada.`);
        continue;
    }

    console.log(`Caixa processada ${valor}`);
    processadas++;

    if (processadas == 5) {
        console.log(`Limite de caixas processadas atingido!`);
        break;
    }
}

//10
console.log(`Atividade 10 - Validação de login`);
const tentativas = [`1145`, `2456`, `0967`, `6632`];
const senhaCorreta = `0967`;
let acessoLiberado = false;

for(let i = 0; i <= 3; i++) {
    
    if(tentativas[i] == senhaCorreta) {
        console.log(`Acesso permitido!`);
        acessoLiberado = true;
        break;
    } else {
        console.log(`Acesso negado.`);
    }
}
if (!acessoLiberado) {
    console.log(`Acesso bloqueado (3 tentativas usadas).`);
}