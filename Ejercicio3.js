const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let base = Math.floor(Math.random() * 9) + 2;     
let exp = Math.floor(Math.random() * 5) + 1;      
let correcto = Math.pow(base, exp);

rl.question(`¿Cuánto es ${base}^${exp}? `, (input) => {
  let respuesta = parseInt(input);

  if (respuesta === correcto) {
    console.log("¡Correcto!");
  } else {
    console.log(`Incorrecto. La respuesta correcta es ${correcto}.`);
    console.log(`Diferencia absoluta: ${Math.abs(correcto - respuesta)}`);
  }

  rl.close();
});
