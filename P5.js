// 5. Spread y Rest operator
// •	Usa spread para clonar y extender un objeto de configuración.
// •	Usa rest para crear una función que reciba números infinitos y devuelva su promedio.



const configBase = {    // Objeto base de configuración
  nombre: "Camilo",
  Apellido: "Velez"
};


const configExtendida = {   // Nuevo objeto que extiende configBase usando spread operator
  ...configBase,
  edad: 25,
  ciudad: "Medellin"
};


console.log("Configuración base:", configBase); // Muestra el objeto base
console.log("Configuraicon Extendida",configExtendida); // Muestra el objeto extendido  


function promedio(...numeros) {  // Función que calcula el promedio de números usando rest operator
  const suma = numeros.reduce((acum, num) => acum + num, 0);    // Suma todos los números
  return suma / numeros.length;     // Retorna el promedio
}

// Pruebas de la función promedio
console.log("Promedio de 10, 20, 30:", promedio(10, 20, 30));  // → 20
console.log("Promedio de 5, 15, 25, 35:", promedio(5, 15, 25, 35));  // → 20


