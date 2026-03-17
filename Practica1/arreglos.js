// 1. qué es un arreglo
// podemos declarar un arreglo de la siguiente manera, se pueden agregar elementos de cualquier tipo, incluso mezclados
// eliminar elementos con pop() o shift() o splice() y demás.
let arreglo = [1, 2, 3, 4, 5];
let nombres = ["Juan", "María", "Pedro"];
// también podemos declarar un arreglo vacío y luego agregar elementos
let arregloVacio = [];
arregloVacio.push(6);
// podemos acceder a los elementos del arreglo utilizando su índice
console.log(arreglo[0]); // imprime 1
console.log(nombres[0]); // imprime Juan
console.log(arreglo[4]);// imprime 5
// también podemos modificar los elementos del arreglo utilizando su índice
arreglo[0] = 10;
console.log(arreglo[0]); // imprime 10

// podemos recorrer un arreglo utilizando un ciclo for
for (let i = 0; i < arreglo.length; i++) {
    console.log(arreglo[i]);
}

//pueden ser dinamicos, es decir, podemos agregar o eliminar elementos en cualquier momento
arreglo.push(6);
console.log(arreglo); // imprime [10, 2, 3, 4, 5, 6]
arreglo.pop();
console.log(arreglo); // imprime [10, 2, 3, 4, 5]

//modificar un arreglo
let colores = ["rojo", "verde", "azul"];
colores.push("amarillo");
console.log(colores); // imprime ["rojo", "verde", "azul", "amarillo"]
colores.unshift("negro");
console.log(colores); // imprime ["negro", "rojo", "verde", "azul", "amarillo"]

//se pueden mover los elementos de un arreglo utilizando métodos como splice()
colores.splice(1, 0, "blanco");
console.log(colores); // imprime ["negro", "blanco", "rojo", "verde", "azul", "amarillo"]

//eliminar elementos de un arreglo utilizando splice()
colores.pop(); //elimina el último elemento del arreglo
console.log(colores); // imprime ["negro", "blanco", "rojo", "verde", "azul"]

colores.shift(); //elimina el primer elemento del arreglo
console.log(colores); // imprime ["blanco", "rojo", "verde", "azul"]

colores.splice(1, 1); //elimina el elemento en el índice 1 (rojo)
console.log(colores); // imprime ["blanco", "verde", "azul"]

// podemos buscar un elemento en un arreglo utilizando el método indexOf()
console.log(colores.indexOf("verde")); // imprime 1
console.log(colores.indexOf("amarillo")); // imprime -1 (no se encuentra el elemento)
//podemos encontrar un elemento utilizando el método find()
let encontrado = colores.find(color => color === "azul");
console.log(encontrado); // imprime "azul"

//6. filtrar elementos de un arreglo utilizando el método filter()
let frutas = ["manzana", "banana", "naranja", "pera"];
let frutasConA = frutas.filter(fruta => fruta.includes("a"));
console.log(frutasConA); // imprime ["manzana", "banana", "naranja", "pera"]

let numeros = [1, 2, 3, 4, 5];
let numerosPares = numeros.filter(numero => numero % 2 === 0);
console.log(numerosPares); // imprime [2, 4]
