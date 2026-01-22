/*
  RETO SPRINT – INDUSTRIAL #06

  BUGS A REPARAR:
  1) El stock se resta mal
  2) Condición incorrecta
*/

let stock = [5, 10, 3];
let venta = 4;

if (venta > stock[0]) {
  stock[0] = stock[0] - venta;
}

console.log("Stock restante:", stock[0]);

/*
  SALIDA ESPERADA:
  Stock restante: 1
*/
