//Contar quantos numeros pares e quantos numeros impares temos entre 0 e 100.
let totalNumerosPares = 0;
let totalNumerosImpares = 0;

//Usando laços de repetição
console.log(`Números pares de 0 a 100:`);
for (let i = 0; i <= 100; i++) {
  if (i % 2 == 0) {
    console.log(`${i}`);
    totalNumerosPares++;
  }
}
console.log(`Números ímpares de 0 a 100`);
for (let i = 0; i <= 100; i++) {
  if (i % 2 !== 0) {
    console.log(`${i}`);
    totalNumerosImpares++;
  }
}
console.log(
  `São ${totalNumerosPares} números pares e ${totalNumerosImpares} números ímpares.`,
);
