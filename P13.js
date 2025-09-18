// 13. JSON en práctica
// Crea un objeto, conviértelo a JSON con JSON.stringify, guárdalo en localStorage y luego recupéralo con JSON.parse.


const usuario = {           // Creamos un objeto
  id: 1,
  nombre: "Camilo",
  ciudad: "Medellín"
};
const usuarioJSON = JSON.stringify(usuario);        //  Lo convertimos a JSON

localStorage.setItem("usuarioGuardado", usuarioJSON);   //  Lo guardamos en localStorage con una clave

const recuperado = localStorage.getItem("usuarioGuardado"); // Lo recuperamos usando la misma clave

const usuarioFinal = JSON.parse(recuperado);    // Lo convertimos de nuevo a objeto

console.log(usuarioFinal);  // Muestra el objeto original { id: 1, nombre: "Camilo", ciudad: "Medellín" }
console.log(usuarioFinal.nombre); // Muestra "Camilo"