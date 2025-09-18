// 15. Clases
// Crea una clase Tarea con titulo, estado (pendiente/completada) y un método toggleEstado().

class Tarea {               // Definición de la clase Tarea
  constructor(titulo) {     // Constructor que recibe el título de la tarea
    this.titulo = titulo;   
    this.estado = "pendiente"; // Estado inicial
  }

  toggleEstado() {          // Método para cambiar el estado
    this.estado = this.estado === "pendiente" ? "completada" : "pendiente"; // Alterna entre "pendiente" y "completada"
  }
}

const miTarea = new Tarea("Estudiar JavaScript");   // Crea una instancia de Tarea

console.log(miTarea); // { titulo: 'Estudiar JavaScript', estado: 'pendiente' }

miTarea.toggleEstado(); // Cambia a 'completada'
console.log(miTarea); // { titulo: 'Estudiar JavaScript', estado: 'completada' }

miTarea.toggleEstado(); // Vuelve a 'pendiente'
console.log(miTarea); // { titulo: 'Estudiar JavaScript', estado: 'pendiente' }