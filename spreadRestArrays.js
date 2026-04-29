const frutas = [`Maçã`, `Banana`, `Goiaba`];
const maisFrutas = [`Uva`, `Morango`, `Kiwi`];

const clone = [...frutas];

const todasAsFrutas = [...frutas, ...maisFrutas];

frutas.push(`Pitanga`);

console.log(frutas);
console.log(maisFrutas);
console.log(clone);
console.log(todasAsFrutas);

const [primeiro, segundo, ...restante] = todasAsFrutas

console.log(primeiro);
console.log(segundo);
console.log(restante);