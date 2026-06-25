//DEFINICION DE VARIABLES 
const url = "http://localhost:3000/api/articulos/"; //URL de la API

const contenedor = document.querySelector('tbody'); //Contenedor de la tabla

let resultados = ''; //Variable para almacenar los resultados de la API


const modalArticulo = new bootstrap.Modal(document.getElementById('modalArticulo')); //Modal de Bootstrap
const form = document.querySelector('form'); //Formulario del modal
const nombre = document.getElementById('nombre'); //Input del nombre del articulo
const precio = document.getElementById('precio'); //Input del precio del articulo
const stock = document.getElementById('stock'); //Input del stock del articulo
let opcion = ""; //Variable para almacenar la opción seleccionada (crear o editar)


btnCrear.addEventListener('click', () => { //Evento para el botón de crear
    descripcion.value =""; //Limpiar el input de descripción
    precio.value =""; //Limpiar el input de precio
    stock.value =""; //Limpiar el input de stock        
        
    modalArticulo.show(); //Mostrar el modal
    opcion = 'crear'; //Asignar la opción de crear
});
//Funcion para mostrar los datos en la tabla
const mostrar = (articulos) => { //Función para mostrar los datos en la tabla
    articulos.forEach(articulo => { //Recorrer los datos obtenidos de la API
        resultados += 
                 `<tr>
                 <td>${articulo.id}</td>
                 <td>${articulo.descripcion}</td>
                 <td>$${articulo.precio}</td>
                 <td>${articulo.stock}</td>
                 <td class="text-center"><a class="btnEditar btn btn-primary">Editar</a>
                                  <a class="text-center"><a class="btnBorrar btn btn-danger">Borrar</a></td>

                 </tr>`;
    });
    contenedor.innerHTML = resultados; //Insertar los resultados en el contenedor de la tabla
};

//Procedimiento Mostrar 

fetch(url) //Llamada a la API para obtener los datos
         .then(response => response.json()) //Convertir la respuesta a JSON
            .then(data => mostrar(data)) //Llamar a la función mostrar con los datos obtenidos
            .catch(error => console.log(error)); //Capturar errores