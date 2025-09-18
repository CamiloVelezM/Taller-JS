// 10. Promesas
// Crea una función getProducto(id) que devuelva una promesa:
// •	Resuelta si el producto existe en un arreglo.
// •	Rechazada con un error si no existe.



// Arreglo de productos
const productos = [
  { id: 1, nombre: "Mouse" },
  { id: 2, nombre: "Teclado" },
  { id: 3, nombre: "Monitor" }
];

function getProducto(id) {                      // Función que devuelve una promesa para buscar un producto por id
  return new Promise((resolve, reject) => {     // Nueva promesa
    const producto = productos.find(p => p.id === id);  // Busca el producto por id

    if (producto) {
      resolve(producto);                // Si lo encontramos, resolvemos la promesa con el producto
    } else {
      reject({});                       // Si no, rechazamos con un objeto vacío
    }
  });
}

// Ejemplo de uso
getProducto(2)
  .then(resultado => {
    console.log("Producto encontrado:", resultado);
  })
  .catch(error => {
    console.log("Producto no existe:", error);
  });
