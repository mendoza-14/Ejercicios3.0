/*
  RETO SPRINT – INDUSTRIAL

  El programa simula el cálculo de notas de un curso.

  BUGS A REPARAR:
  1) El promedio sale mal
  2) El programa no cuenta bien los aprobados
  3) Hay un error de comparación en una condición
  4) El ciclo no recorre correctamente el arreglo
  5) Hay una variable mal escrita
*/

var notas = [60, 70, "80", 40, 90];
var suma = 0;
var aprobados = 0;

for (var i = 0; i <= notas.length; i++) {
  suma = suma + notas[i];

  if (notas[i] > "61") {
    aprobados++;
  }
}

var promdio = suma / notas.length;

console.log("Promedio:", promedio);
console.log("Aprobados:", aprobados);

/*
  SALIDA ESPERADA:
  Promedio: 68
  Aprobados: 3
*/
