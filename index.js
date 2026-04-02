/*
Nota: Crear un repositorio y versionar cada ejercicio mediante un commit
con el mensaje que considere mas claro. Crear un repositorio remoto y
sincronizar el local con el mismo.
Datos simulados:
const productos = [
{ id: 1, nombre: "Remera", precio: 1500, categoria: "Ropa" },
{ id: 2, nombre: "Pantalón", precio: 2500, categoria: "Ropa" },
{ id: 3, nombre: "Zapatillas", precio: 8000, categoria: "Calzado" },
{ id: 4, nombre: "Gorra", precio: 1200, categoria: "Accesorios" },
{ id: 5, nombre: "Campera", precio: 9500, categoria: "Ropa" }
];

Parte 1: Acceso a elementos y recorrido de
arrays
1. Acceder a propiedades individuales:
Mostrá en la consola el nombre del primer producto de la lista.
2. Recorrido con for...of:
Usá un bucle for...of para mostrar en consola el nombre y el precio
de cada producto.
Formato sugerido: "Producto: Remera - Precio: $1500"
3. Recorrido con .forEach():
Repetí el ejercicio anterior, pero usando el método .forEach() en
lugar del bucle tradicional.

Parte 2: Métodos de transformación y
filtrado
4. Obtener solo los nombres con .map():
Creá un nuevo array que contenga únicamente los nombres de los
productos.
Mostralo en consola.
Resultado esperado: ["Remera", "Pantalón", "Zapatillas", "Gorra",
"Campera"]
5. Filtrar por categoría con .filter():
Creá un nuevo array que contenga solo los productos cuya categoría
sea "Ropa".
Mostrar en consola.
6. Filtrar por precio con .filter():
Creá un array que contenga todos los productos cuyo precio sea mayor
a $3000.
7. Buscar un producto específico con .find():
Usá el método .find() para encontrar el objeto que tenga como nombre
"Gorra".
Mostralo completo en consola.

Parte 3: Métodos de validación
8. Verificar con .some():
Usá .some() para comprobar si existe algún producto con un precio
mayor a $10.000.
Mostrá el resultado (true o false).
9. Verificar con .every():
Usá .every() para saber si todos los productos cuestan más de $1000.
Mostrá el resultado.
10.Verificar existencia con .includes():
Usando el array de nombres creado en el punto 4, comprobá si
contiene el nombre "Campera".

Parte 4:
11.Ordenar con .sort():
Ordená los productos por precio de menor a mayor.
Mostrá el nuevo array ordenado.
12.Generar mensajes personalizados con .map():
Usá .map() para crear un array de strings como este:
"El producto Remera cuesta $1500 y pertenece a la categoría Ropa."
Mostrá el resultado en consola.
13. Agregar productos con spread:
Crear un nuevo array de objetos con más productos.
Utilizar el operador spread para combinar ambos arrays de productos
en un nuevo array.
Mostrar el array resultante en la consola.

*/

const productos = [
    { id: 1, nombre: "Remera", precio: 1500, categoria: "Ropa" },
    { id: 2, nombre: "Pantalón", precio: 2500, categoria: "Ropa" },
    { id: 3, nombre: "Zapatillas", precio: 8000, categoria: "Calzado" },
    { id: 4, nombre: "Gorra", precio: 1200, categoria: "Accesorios" },
    { id: 5, nombre: "Campera", precio: 9500, categoria: "Ropa" }
];

// 1. Acceder a propiedades individuales:
// Mostrá en la consola el nombre del primer producto de la lista.
console.log("1. Acceso a propiedades individuales:");
console.log(productos[0].nombre);

// 2. Recorrido con for...of:
// Usá un bucle for...of para mostrar en consola el nombre y el precio de cada producto.
console.log("\n2. Recorrido con for...of:");
for (const producto of productos) {
    console.log(`Producto: ${producto.nombre} - Precio: $${producto.precio}`);
}

// 3. Recorrido con .forEach():
// Repetí el ejercicio anterior, pero usando el método .forEach() en lugar del bucle tradicional.
console.log("\n3. Recorrido con .forEach():");
productos.forEach(producto => {
    console.log(`Producto: ${producto.nombre} - Precio: $${producto.precio}`);
});

// --- Parte 2: Métodos de transformación y filtrado ---

// 4. Obtener solo los nombres con .map():
console.log("\n4. Obtener solo los nombres con .map():");
const nombresProductos = productos.map(producto => producto.nombre);
console.log(nombresProductos);

// 5. Filtrar por categoría con .filter():
console.log("\n5. Filtrar por categoría con .filter():");
const productosRopa = productos.filter(producto => producto.categoria === "Ropa");
console.log(productosRopa);

// 6. Filtrar por precio con .filter():
console.log("\n6. Filtrar por precio con .filter():");
const productosMas3000 = productos.filter(producto => producto.precio > 3000);
console.log(productosMas3000);

// 7. Buscar un producto específico con .find():
console.log("\n7. Buscar un producto específico con .find():");
const gorra = productos.find(producto => producto.nombre === "Gorra");
console.log(gorra);

// --- Parte 3: Métodos de validación ---

// 8. Verificar con .some():
console.log("\n8. Verificar con .some():");
const hayMayorA10000 = productos.some(producto => producto.precio > 10000);
console.log(hayMayorA10000);

// 9. Verificar con .every():
console.log("\n9. Verificar con .every():");
const todosMayorA1000 = productos.every(producto => producto.precio > 1000);
console.log(todosMayorA1000);

// 10. Verificar existencia con .includes():
console.log("\n10. Verificar existencia con .includes():");
const incluyeCampera = nombresProductos.includes("Campera");
console.log(incluyeCampera);

// --- Parte 4 ---

// 11. Ordenar con .sort():
// Hacemos una copia del array con destructuring para no mutar el array original (ya que .sort() muta el array en su lugar)
console.log("\n11. Ordenar con .sort():");
const productosOrdenados = [...productos].sort((a, b) => a.precio - b.precio);
console.log(productosOrdenados);

// 12. Generar mensajes personalizados con .map():
console.log("\n12. Generar mensajes personalizados con .map():");
const mensajes = productos.map(producto => `El producto ${producto.nombre} cuesta $${producto.precio} y pertenece a la categoría ${producto.categoria}.`);
console.log(mensajes);

// 13. Agregar productos con spread:
console.log("\n13. Agregar productos con spread:");
const nuevosProductos = [
    { id: 6, nombre: "Buzo", precio: 6000, categoria: "Ropa" },
    { id: 7, nombre: "Medias", precio: 800, categoria: "Accesorios" }
];
const todosLosProductos = [...productos, ...nuevosProductos];
console.log(todosLosProductos);
