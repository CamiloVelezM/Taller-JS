
// 3. Operador ternario anidado
// Crea una función que reciba un número y devuelva:
// •	"Negativo" si es menor que 0.
// •	"Cero" si es igual a 0.
// •	"Positivo" si es mayor que 0.





function evaluarNumero(num) {   // Función que evalúa si un número es negativo, cero o positivo
  return num < 0 ? "Negativo" : num === 0 ? "Cero" : "Positivo";    // Uso de operador ternario anidado
}

// Ejemplos de uso
console.log(evaluarNumero(-1)); // Negativo
console.log(evaluarNumero(0));  // Cero
console.log(evaluarNumero(30));  // Positivo