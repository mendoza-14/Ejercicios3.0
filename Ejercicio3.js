/*
  RETO SPRINT – INDUSTRIAL #03

  BUGS A REPARAR:
  1) La condición de par/impar está mal
  2) Un contador nunca incrementa
*/

let numeros = [1, 2, 3, 4, 5, 6];
let pares = 0;
let impares = 0;

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 == 1) {
    pares++;
  } else {
    impares = impares;
  }
}

console.log("Pares:", pares);
console.log("Impares:", impares);

/*
  SALIDA ESPERADA:
  Pares: 3
  Impares: 3
*/
