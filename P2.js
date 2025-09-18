// 2. Template strings
// Crea una función que reciba un objeto usuario con nombre y rol, y retorne:
// El usuario Ana tiene el rol de administrador. usando template literals.


function describirUsuario(usuario) {
  return `El usuario ${usuario.nombre} tiene el rol de ${usuario.rol}.`; // Uso de template literals
}

const usuario = { nombre: "Ana", rol: "administrador" };    // Objeto usuario
console.log(describirUsuario(usuario)); // Llamada a la función y muestra el resultado