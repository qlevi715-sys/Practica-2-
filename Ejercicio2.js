const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ingrese números enteros separados por espacios: ", (input) => {
  let numeros = input.trim().split(/\s+/).map(Number);

  let max = Math.max(...numeros);
  let min = Math.min(...numeros);
  let promedio = numeros.reduce((a, b) => a + b, 0) / numeros.length;

  console.log(`Número mayor: ${max}`);
  console.log(`Número menor: ${min}`);
  console.log(`Promedio: ${promedio.toPrecision(3)}`);

  rl.close();
});
