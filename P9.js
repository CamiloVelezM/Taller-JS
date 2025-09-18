// 9. Funciones como callbacks
// Crea una función operar(a, b, callback) que pueda recibir distintas
//  funciones (sumar, restar, multiplicar) y ejecute la operación.


const operal = (a, b, callback) => callback(a, b);      // Función que recibe dos números y un callback para operar

console.log(operal(4, 2, (x, y) => x + y)); // 6        // Suma
console.log(operal(4, 2, (x, y) => x - y)); // 2        // Resta
console.log(operal(4, 2, (x, y) => x * y)); // 8        // Multiplicación
