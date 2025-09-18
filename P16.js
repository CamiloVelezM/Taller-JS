// 16. CRUD de tareas en memoria
// Usando un arreglo, implementa funciones para crear, leer, actualizar y eliminar tareas.

let ejercicios = [];

function agregarEjercicio(nombre) {                         // Agrega un nuevo ejercicio al arreglo
  ejercicios.push({ id: ejercicios.length + 1, nombre });   // Asigna un id basado en la longitud actual del arreglo
}

function verEjercicios() {                                  // Muestra todos los ejercicios
  console.log(ejercicios);                                  // Imprime el arreglo de ejercicios
}

function editarEjercicio(id, nuevoNombre) {                 // Edita el nombre de un ejercicio por id
  const ejercicio = ejercicios.find(e => e.id === id);      // Busca el ejercicio por id
  if (ejercicio) ejercicio.nombre = nuevoNombre;            // Si lo encuentra, actualiza el nombre
}

function borrarEjercicio(id) {                          // Elimina un ejercicio por id
  ejercicios = ejercicios.filter(e => e.id !== id);     // Filtra el arreglo para excluir el ejercicio con el id dado
}

agregarEjercicio("Sentadillas");                        // agrega un ejercicio
agregarEjercicio("Flexiones");                          // agrega otro ejercicio
verEjercicios(); // muestra los dos

editarEjercicio(1, "Sentadillas profundas");            // edita el primer ejercicio
borrarEjercicio(2);                                      // borra el segundo ejercicio      
verEjercicios(); // muestra solo el ejercicio editado
