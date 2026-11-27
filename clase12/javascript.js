
let resultados = [];


for (let i = 1; i <= 100; i++) {
    
    if (i % 3 === 0 && i % 5 === 0) {
        resultados.push("FizzBuzz");
    } 
   
    else if (i % 3 === 0) {
        resultados.push("Fizz");
    } 
    
    else if (i % 5 === 0) {
        resultados.push("Buzz");
    } 
    
    else {
        resultados.push(i);
    }
}

console.log(resultados);

//ejercicio 2 


let suma = [];

for (let  i =1 ; i<=10 ; i++);


     if(i % 2===0);{

        suma.push("los numeros pares son ");

     }
     console.log ("2,4,6,8,10");




     //ejercicio 3


     function segundoMayor(arr) {
    let mayor = -Infinity;
    let segundo = -Infinity;
    let i = 0;

 
    while (arr[i] !== undefined) {
        if (arr[i] > mayor) {
            mayor = arr[i];
        }
        i++;
    }

    
    i = 0;
    while (arr[i] !== undefined) {
        if (arr[i] > segundo && arr[i] < mayor) {
            segundo = arr[i];
        }
        i++;
    }

    return segundo;
}


console.log(segundoMayor([5, 9, 2, 9, 7]));

