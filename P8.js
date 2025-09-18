// 8. Buscar en arrays
// Dado un arreglo de usuarios con id, encuentra al usuario con id 2 usando .find().
// Si no existe, devuelve un objeto vacío {}.


const usuarios = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Luis" },
  { id: 3, nombre: "Camilo" }
];

const usuarioEncontrado = usuarios.find(u => u.id === 2) || {};     // Busca el usuario con id 2 o devuelve {}

console.log(usuarioEncontrado);     // Muestra: { id: 2, nombre: "Luis" } o {} si no se encuentra