import { obtenerProductos, obtenerProducto, agregarProducto, eliminarProducto } from './fakestoreapi.js';
const arg = process.argv.slice(2); // Obtiene los argumentos.

if (arg[0] == 'GET' && arg[1] == 'products') { // Validación para mostrar todos los productos.
    obtenerProductos(); // Muestra todos los productos.
} else if (arg[0] == 'GET' && arg[1].includes('products/')){ // Validación para mostrar un producto.
    obtenerProducto(arg[1]); // Muestra un producto.
} else if (arg[0] == 'POST' && arg[1] == 'products' && arg.length == 5 ){ // Validación para agregar un producto.
    const producto = {title:arg[2], price:arg[3], category:arg[4]}; // Configura el objeto a almacenar.
    agregarProducto(producto); // Agrega un producto.
}else if (arg[0] == 'DELETE' && arg[1].includes('products/')) { // Validación para eliminar un producto.
    eliminarProducto(arg[1]); // Elimina un producto.
}else{ // En caso de no validar
    console.log('Comando erroneo'); // Muestra un mensaje de error.
}