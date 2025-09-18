// 6. Array methods encadenados
// Dado el arreglo:
// let numeros = [3, 8, 12, 5, 20, 7];
// Obtén el doble de los números mayores que 6 usando .filter() y .map() encadenados.


let numeros = [3, 8, 12, 5, 20, 7];

let resultado = numeros        // Uso de métodos encadenados
  .filter(num => num > 6)     // Filtra los números mayores que 6
  .map(num => num * 2);       // Multiplica cada uno por 2

console.log(resultado);       // [16, 24, 40, 14]