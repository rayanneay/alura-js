console.log(`Bem vindo ao Praticando JS: Condicionais!`);
//01
console.log(`Atividade 01 - Acesso liberado?`);

const idade01 = 19;

if (idade01 >= 18) {
    console.log(`Acesso permitido.`);
} else {
    console.log(`Acesso negado.`);
}

//02
console.log(`Atividade 02 - Classificando a temperatura`);
const temperatura02 = 22;

if (temperatura02 > 25) {
    console.log(`Quente.`)
} else if (temperatura02 >= 15) {
    console.log(`Agradável.`)
} else {
    console.log(`Frio.`);
}

//03
console.log(`Atividade 03 - Classificação de idades para uma atividade`);
const idade03 = 15;

if (idade03 >= 18) {
    console.log(`Adulto.`);
} else if (idade03 >= 12) {
    console.log(`Juvenil.`);
} else {
    console.log(`Infantil.`);
}

//04
console.log(`Atividade 04 - Horário de funcionamento da loja`);
const diaSemana = 4;

switch(diaSemana) {
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
        console.log(`A loja está aberta no horário normal: 9h às 18h.`);
        break;
    case 7:
    case 1:
        console.log(`A loja está aberta em horário especial: 10h às 14h.`);
        break;
    default:
        console.log(`Dia da Semana não identificado.`);
        break;
}

//05
console.log(`Atividade 05 - Validação de login`);
const usuario = `Admin`;

const usuario04 = usuario === `Admin`
    ? `Login bem sucedido!`
    : `Usuário inválido`;

console.log(usuario04);

//06
console.log(`Atividade 06 - Verificando compatibilidade de tipos de frutas`);
const fruta = `maçã`;

if (fruta == `laranja` || fruta == `abacaxi`) {
    console.log(`Fruta compatível para a receita.`);
} else {
    console.log(`Fruta incompatível para a receita.`);
}

//07
console.log(`Atividade 07 - Controle de acesso com manutenção`);
const carrinhoVazio = false;

if (carrinhoVazio == false) {
    console.log(`Compra finalizada com sucesso!`);
} else {
    console.log(`Não é possível finalizar a compra: carrinho vazio.`);
}

//08
console.log(`Atividade 08 - Verificando o status de pagamento`);
const status = `aprovado`;

switch(status) {
    case `aprovado`:
        console.log(`Pagamento aprovado.`);
        break;
    case `pendente`:
        console.log(`Pagamento pendente.`);
        break;
    case `recusado`:
        console.log(`Pagamento recusado.`);
        break;
    default:
        console.log(`Status não reconhecido.`);
        break;
}

//09
console.log(`Atividade 09 - Verificar acesso a nível do jogo`);
const pontos = 10;
const vidas = 2;

if (pontos > 50 && vidas > 1) {
    console.log(`Próximo nível liberado!`);
} else {
    console.log(`Não pode avançar o próximo nível.`);
}

//10
console.log(`Atividade 10 - Nível de bateria do dispositivo`);
const bateria = 65;
const statusBateria = (bateria < 20)
    ? `Crítica.`
    : (bateria <= 80) ? `Moderada.`
    : `Cheia.`;
console.log(statusBateria);