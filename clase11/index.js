

let nombrePanaderia = "Panadería Tiago Torres";
let productos = ["medialunas", "pan casero", "pan criollo", "frances pan", "pepas"];


console.log(`--- Bienvenido al sistema de ${nombrePanaderia} ---`);
console.log("Stock inicial:", productos);


productos.push("facturas");
console.log("Stock tras nueva tanda:", productos);


let productoVendido = productos.pop();
console.log(`Se vendió: ${productoVendido}`);
console.log("Stock restante:", productos);


let hayMedialunas = productos.includes("medialunas");
console.log(`¿Hay medialunas disponibles?: ${hayMedialunas}`);


console.log("--- Iniciando horneado matutino ---");
for (let tanda = 1; tanda <= 4; tanda++) {
    console.log(`Tanda número ${tanda} horneada con éxito en el horno principal.`);
}






//let arreglo =["hola", "chau"];


//arreglo.push("luna")

//console.log(arreglo);

//arreglo.pop("luna")
//console.log(arreglo);





//console.log(typeof(arreglo));

//console.log(arreglo.includes("hola"));

//console.log(arreglo.some(e=>e==="baba"));//compara si hola es igual a baba

//for(let i=0; i<5 ; i++);{
   
    //console.log('holacomo estas es acumulante $(i)')





//}   