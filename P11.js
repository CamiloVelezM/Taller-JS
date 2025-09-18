// 11. Async/Await
// Reescribe el ejercicio anterior con async/await y manejo de errores usando try/catch.

const productos = [
  { id: 1, nombre: "Mouse" },
  { id: 2, nombre: "Teclado" },
  { id: 3, nombre: "Monitor" }
];

function getProducto(id) {                          // Función que devuelve una promesa para buscar un producto por id//    
  return new Promise((resolve, reject) => {         // Nueva promesa
    const producto = productos.find(p => p.id === id);  // Busca el producto por id
    producto ? resolve(producto) : reject({});
  });
}

// Función async que usa await y try/catch
async function buscarProducto(id) {
  try {
    const resultado = await getProducto(id);            // Espera la resolución de la promesa
    console.log("Producto encontrado:", resultado);
  } catch (error) {                                     // Manejo de errores
    console.log("Producto no existe:", error);
  }
}

// Ejemplo de uso
buscarProducto(2); // Producto encontrado
buscarProducto(5); // Producto no existe