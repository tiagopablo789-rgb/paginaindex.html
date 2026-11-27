// Ejercicio 1
function multiplicar(a, b) {
    console.log(a * b);
}

// Prueba Ejercicio 1
multiplicar(5, 4);


// Ejercicio 2
function calcularDoble(numero) {
    return numero * 2;
}


let resultado = calcularDoble(10);
console.log(resultado);


// Ejercicio 3
// Nota: prompt() funciona si ejecutas el código vinculado a un HTML en el navegador. 
// Si usas Node.js directamente en la terminal de Visual Studio Code, reemplaza los prompt por valores fijos (ej: let nombreApellido = "Juan Pérez";)

let nombreApellido = prompt("tiago torres:");
let importe = parseFloat(prompt("500.000:"));

function calcularResumenPrestamo(nombre, prestamo) {
    const tasaInteresAnual = 0.35;
    const cantidadCuotas = 4;
    
    let totalInteres = prestamo * tasaInteresAnual;
    let totalAPagar = prestamo + totalInteres;
    let costoCuota = totalAPagar / cantidadCuotas;
    
    console.log("--- Resumen de la Operación ---");
    console.log("Cliente: " + nombre);
    console.log("Importe del préstamo: $" + prestamo);
    console.log("Tasa de interés aplicada: 35%");
    console.log("Total a devolver: $" + totalAPagar);
    console.log("Plan de pago: " + cantidadCuotas + " cuotas de $" + costoCuota);
}

calcularResumenPrestamo(nombreApellido, importe);