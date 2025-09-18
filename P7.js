// 7. Ordenamiento avanzado
// Dado un arreglo de objetos con productos:
// [
//   { nombre: "Mouse", precio: 25 },
//   { nombre: "Teclado", precio: 60 },
//   { nombre: "Monitor", precio: 200 }
// ]
// Ordénalos de menor a mayor precio con .sort().


let productos = [
  { nombre: "Mouse", precio: 25 },
  { nombre: "Teclado", precio: 60 },
  { nombre: "Monitor", precio: 200 }
];

productos.sort((a, b) => a.precio - b.precio);  // Ordena los productos por precio de menor a mayor

console.log("Productos ordenados por precio (menor a mayor):");     // Mensaje descriptivo
console.log(productos);
