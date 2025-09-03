const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let precios = [];
let contador = 0;

function pedirPrecio() {
  rl.question(`Ingrese el precio ${contador + 1}: `, (input) => {
    let precio = parseFloat(input);

    if (isNaN(precio)) {
      console.log("Valor inválido, ingrese un número.");
      pedirPrecio(); 
      return;
    }

    precios.push(precio);
    contador++;

    if (contador < 3) {
      pedirPrecio();
    } else {
      let suma = precios[0] + precios[1] + precios[2];
      console.log(`La suma total es: $${suma.toFixed(2)}`);
      rl.close();
    }
  });
}

pedirPrecio();
