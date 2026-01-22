/*
  RETO SPRINT – INDUSTRIAL #02

  BUGS A REPARAR:
  1) El total se calcula mal por tipos de datos
  2) El ciclo recorre una posición de más
  3) El cambio sale negativo
*/

let precios = [10, "20", 5, "15"];
let pago = 60;
let total = 0;

for (let i = 0; i <= precios.length; i++) {
  total = total + precios[i];
}

let cambio = total - pago;

console.log("Total:", total);
console.log("Cambio:", cambio);

/*
  SALIDA ESPERADA:
  Total: 50
  Cambio: 10
*/
