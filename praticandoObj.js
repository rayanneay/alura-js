// adicione ao obj um método para calcular a idade da pessoa e retornar o valor no terminal como string.

const user = {
  nome: "Roberta R",
  nascimento: "1996-01-01",
  cpf: "23445667889",
  pontuacao: 4576,
  trofeus: ["speedrunner", "indie"],
};

user.calculaIdade = function calculaIdade() {
  const anoNasc = parseInt(this.nascimento.slice(0, 4));
  const idade = new Date().getFullYear() - anoNasc;
  console.log(`a idade é: ${idade}`);
};
user.calculaIdade();

//----------------------------------------------------
console.log(`Bem vindo ao Praticando JS: Objetos!`);
//----------------------------------------------------

//01
console.log(`Atividade 01 - Criando um objeto com dados de um produto`);
const produto = {
  nome: `fone de ouvido`,
  preco: 149.9,
  disponivel: true,
};
console.log(produto);

//02
console.log(`Atividade 02 - Acessando dados com ponto e colchetes`);
const configuracoes = {
  tema: `dark`,
  notificacoes: true,
  idioma: `pt-BR`,
};
console.log(`Tema: ${configuracoes.tema}`);
console.log(`Idioma: ${configuracoes.idioma}`);

//03
console.log(`Atividade 03 - Lidando com arrays dentro de objetos`);
const receita = {
  nome: `bolo de cenoura`,
  ingredientes: [
    `cenoura`,
    ` farinha de trigo `,
    ` açúcar `,
    ` ovos `,
    ` óleo de soja `,
    ` fermento `,
  ],
  tempoDePreparo: 60,
};
console.log(`Ingrediente complementar:${receita.ingredientes[2]}`);

//04
console.log(`Atividade 04 - Removendo uma propriedade`);
const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2022,
  modeloAntigo: "Corolla XEi",
};

delete carro.modeloAntigo;
console.log(carro);

//05
console.log(`Atividade 05 - Iterando um array de objetos`);
const dispositivos = [
  { nome: `celular`, status: `ativo` },
  { nome: `kindle`, status: `ativo` },
  { nome: `iPad`, status: `ativo` },
];
for (const dispositivo of dispositivos) {
  console.log(
    `Dispositivo: ${dispositivo.nome}, Status: ${dispositivo.status}.`,
  );
}

//06
console.log(`Atividade 06 - Criando métodos dentro de um objeto`);
const maquina = {
  nome: "Esteira Transportadora",
  funcionando: true,
  exibirStatus() {
    if (this.funcionando == true) {
      console.log(`${this.nome} está: Em funcionamento.`);
    } else {
      console.log(`A ${this.nome} está: Parada.`);
    }
  },
};
maquina.exibirStatus();

//07
console.log(`Atividade 07 - Montando um objeto a partir de pares chave-valor`);
const montarObjeto = [
  ["nome", "João"],
  ["idade", 30],
  ["cidade", "Curitiba"],
];
const novoObjeto = Object.fromEntries(montarObjeto);
console.log(novoObjeto);

//08
console.log(`Atividade 08 - Criando um sistema de inspeção`);
const relatorioMedidas = {
  temperatura: 35,
  vibracao: 70,
  pressao: 20,
  nivelRuido: 100,
};
for (let [key, value] of Object.entries(relatorioMedidas)) {
  const stats = value > 50 ? `alert` : `ok`;
  console.log(`${key}: ${value} (${stats})`);
}
console.log(Object.keys(relatorioMedidas));
console.log(Object.values(relatorioMedidas));

//09
console.log(`Atividade 09 - Gerando um relatório de manutenção`);
const manutencao = {
  jan: 2,
  fev: 0,
  mar: 5,
  abr: 4,
  mai: 0,
  jun: 7,
};
let totalDiaParado = 0;

//O total de dias parados no ano.
for (let diaParado of Object.values(manutencao)) {
  totalDiaParado += diaParado;
}
console.log(`Dias parados: ${totalDiaParado}`);

let mesesMan = 0;

//A quantidade de meses com manutenção (ou seja, com valor maior que zero).
for (let mesesEmManutencao of Object.values(manutencao)) {
  if (mesesEmManutencao > 0) {
    mesesMan++;
  }
}
console.log(`Meses com manutenção rgistrada: ${mesesMan}`);

//Um alerta caso o total de dias parados seja maior que 20 dias
if (totalDiaParado > 20) {
  console.log(`Status: Atenção! Acima do limite anual.`);
} else {
  console.log(`Status: Dentro do limite anual`);
}

//10
console.log(`Atividade 10 - Analisando desempenho de estudantes`);
const curso = {
  titulo: `JavaScript Intermediário`,
  estudantes: [
    { nome: `Ana`, progresso: 85 },
    { nome: `Carlos`, progresso: 40 },
    { nome: `Juliana`, progresso: 72 },
    { nome: `Pedro`, progresso: 60 },
  ],
};
let situacao = "";
let i;
let mediaProgresso = 0;
function gerarRelatorio() {
  for (i = 0; i < curso.estudantes.length; i++) {
    if (curso.estudantes[i].progresso >= 70) {
      situacao = `Aprovado`;
    } else {
      situacao = `Em andamento`;
    }
    mediaProgresso += curso.estudantes[i].progresso;

    console.log(
      `Estudante: ${curso.estudantes[i].nome}; Progresso: ${curso.estudantes[i].progresso}%; Situação: ${situacao}.`,
    );
  }
  let mediaFinal = mediaProgresso / curso.estudantes.length;
  console.log(`O total de estudantes é de: ${i}.`);
  console.log(`A média geral da turma é de:${mediaFinal}%`);
}
gerarRelatorio();
