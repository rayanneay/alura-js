const readline = require(`readline`);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(`Bem vindo(a) ao quiz de JS!`);
console.log(`Responda com a letra correta: a, b ou c`);

let acertos = 0;

rl.question(
  `1) Qual a palavra usamos para criar uma função?\n(a) define\n(b) function\n(c) create\n>`,
  (resposta1) => {
    if (resposta1 == "b") {
      acertos++;
    }
    rl.question(
      `1) Qual dessas é uma estrutura de repetição?\n(a) loopar\n(b) repeat\n(c) for\n>`,
      (resposta2) => {
        if (resposta2 == "c") {
          acertos++;
        }
        rl.question(
          `1) Qual valor é considerado falsy em JS?\n(a) 1\n(b) 0\n(c)"texto"\n>`,
          (resposta3) => {
            if (resposta3 == "b") {
              acertos++;
            }
            if (acertos >= 3) {
              console.log(`Parabéns! Você acertou as 3 questões.`);
            } else if (acertos >= 2) {
              console.log(`Muito bom! Continue assim!`);
            } else {
              console.log(`Não acertou nenhuma. Continue praticando.`);
            }
            rl.close();
          },
        );
      },
    );
  },
);