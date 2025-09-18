// 4. Desestructuración de objetos y arreglos
// Dado el objeto:
// const curso = {
//   titulo: "JavaScript",
//   duracion: 40,
//   temas: ["Funciones", "Objetos", "Asincronía"]
// };
// Obtén con desestructuración: titulo, duracion y el primer tema.


const curso = {
  titulo: "JavaScript",                  
  duracion: 40,                          
  temas: ["Funciones", "Objetos", "Asincronía"] // arreglo con los temas del curso
};


const { titulo, duracion, temas } = curso;      // Desestructuración del objeto curso

const primerTema = temas[0];    // Acceso al primer tema del arreglo temas

console.log(titulo);      // Muestra: JavaScript
console.log(duracion);    // Muestra: 40
console.log(primerTema);  // Muestra: Funciones
