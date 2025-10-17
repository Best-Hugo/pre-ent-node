// Definir la url.
const url = 'https://fakestoreapi.com/';

// Definir la configuración para el método GET.
const confGet = {method: 'GET', headers: {'Content-type': 'application/json'}};

/* Método para obtener todos los productos.
** No recibe parámetros.
** Retorna un array de objetos.
*/
export async function obtenerProductos(){
     try {
        const res = await fetch(`${url}products`, confGet); // Consulta a la API.
        const data = await res.json(); // Conviert el resultadon en json.
        console.log('Los productos son ', data);
    } catch (error) { // En caso de error.
        console.log(error); // Muetra el error.
    }
}

/* Método para obtener un producto en particular.
** Recibe como parámetros el id del producto.
** Retorna un objetos.
*/
export async function obtenerProducto(id){
    try {
        const res = await fetch(`${url}/${id}`, confGet); // Realiza la consulta.
        const data = await res.json(); // Convierte la respuesta en json.
        console.log('Los productos son ', data);
    } catch (error) { // En caso de error.
        console.log(error); // Muestra el error
    }
}

/* Método para agregar un producto.
** Recibe como parámetros un objeto con un título[string], un precio[float] y una categoría[string].
** No retorna nada, solo muestra un mensaje de confirmación.
*/
export async function agregarProducto(producto){
    try {
        const res = await fetch(`${url}/products`, {method: 'POST', headers: {'Content-type': 'application/json'}, body: JSON.stringify(producto)}); // Realiza la consulta.
        const data = await res.json(); // Convierte el resultado en json.
        console.log(`Información a guardar: ${data.title} exitosamente.`);
    } catch (error) { // SI ocurre un error.
        console.log(error); // Muestra dicho error.
    }
}

/* Método para eliminar un producto en particular.
** Recibe como parámetro el id del producto a eliminar.
** No retorna nada, solo muestra un mensaje de confirmación.
*/
export async function eliminarProducto(id){
    try {
        const res = await fetch(`${url}${id}`, {method: 'DELETE', }); // Realiza la consulat.
        console.log('Producto eliminado correctamente.');
    } catch (error) { // Si ocurre un error.
        console.log(error); // Muestra dicho error.
    }
}