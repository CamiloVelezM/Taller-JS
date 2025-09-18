//1. Tipos de variables y scope
//Explica y demuestra con código cómo se comportan var, let y const en diferentes bloques { }.

//VAR
var x = 10;
console.log("valor variable X: ", x); // 10

{
    var x = 20; // sobrescribe el valor de 'x'
    console.log("valor variable X despues: ", x); // 20
}

console.log("valor variable X final: ", x); // 20 (se modificó globalmente)


//LET

let y = 30;
console.log("Valor Let general:", y); // 30

{
    let y = 40; // ESTA es una nueva variable (solo existe en esta sección)
    console.log("Valor Let en esta seecion", y); // 40
}

console.log("Valor Let Final:", y); // 30 (no se modificó la original)

//CONST

const z = 50;
console.log("Valor Const general:", z); // 50

//Como es constante no se puede reasignar, pero si es un objeto o array, se pueden modificar sus propiedades o elementos.