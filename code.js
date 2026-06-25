//DEFINICION DE VARIABLES 
const url = "http://localhost:3000/api/articulos/"; //URL de la API

const contenedor = document.querySelector('tbody'); //Contenedor de la tabla

let resultados = ''; //Variable para almacenar los resultados de la API


const modalArticulo = new bootstrap.Modal(document.getElementById('modalArticulo')); //Modal de Bootstrap
const form = document.querySelector('form'); //Formulario del modal
const descripcion = document.getElementById('descripcion'); //Input de la descripción del articulo
const precio = document.getElementById('precio'); //Input del precio del articulo
const stock = document.getElementById('stock'); //Input del stock del articulo
let opcion = ""; //Variable para almacenar la opción seleccionada (crear o editar)
let id = "";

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
                 <td>${articulo.precio}</td>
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


const on = (element, event, selector, handler) => { //Función para delegar eventos
    element.addEventListener(event, e => { //Agregar un evento al elemento
        if (e.target.closest(selector)) { //Si el elemento es el que se está buscando   
            handler(e); //Llamar al manejador del evento
        }
    });
}   
// BOTON BORRAR
on (document, 'click', '.btnBorrar', e => { //Evento para el botón de borrar
const fila = e.target.parentNode.parentNode; //Obtener la fila del botón
const id = fila.firstElementChild.innerHTML; //Obtener el id del articulo

alertify.confirm("Estas segurpo de eliminar el articulo " + id + "?",
  function(){
    fetch(url+id, { //Llamada a la API para borrar el articulo
        method: 'delete' //Método DELETE
    })
    .then(() => location.reload()) //Recargar la página
  },
  function(){
    alertify.error('Cancel');
  });

console.log(fila); //Imprimir la fila en consola
});

//BOTON EDITAR 
on(document, 'click', '.btnEditar', e => { //Evento para el botón de editar
    const fila = e.target.parentNode.parentNode;   //Obtener la fila del botón
    id = fila.children[0].innerHTML; //Obtener el id del articulo
    const descripcion1 = fila.children[1].innerHTML; //Obtener la descripción del articulo
    const precio1 = fila.children[2].innerHTML; //Obtener el precio del articulo
    const stock1 = fila.children[3].innerHTML; //Obtener el stock del articulo 

    descripcion.value = descripcion1; //Asignar la descripción al input
    precio.value = precio1; //Asignar el precio al input
    stock.value = stock1; //Asignar el stock al input
    opcion = 'editar';  //Asignar la opción de editar
    modalArticulo.show();
});
//Procedimiento para crear y editar
form.addEventListener('submit', (e) => { //Evento para el formulario
    e.preventDefault(); //Evitar que se recargue la página
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------
//CREAR
    if (opcion == 'crear') { //Si la opción es crear
       console.log("opcion crear"); //Imprimir en consola
       fetch(url, { //Llamada a la API para crear un nuevo articulo
           method: 'POST', //Método POST
           headers: { //Cabeceras de la petición
               'Content-Type': 'application/json'
           },
           body: JSON.stringify({ //Cuerpo de la petición
               descripcion: descripcion.value,
               precio: precio.value,
               stock: stock.value
           })
       })
       .then( response => response.json()) //Convertir la respuesta a JSON
       .then(() => location.reload())
       .catch( error => console.log(error));
    }
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------
//EDITAR
//EDITAR

if (opcion == 'editar') { //Si la opción es editar
    console.log("opcion editar"); //Imprimir en consola
    fetch(url+id, { //Llamada a la API para editar el articulo
        method: 'PUT', //Método PUT
        headers: { //Cabeceras de la petición
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ //Cuerpo de la petición
            descripcion: descripcion.value,
            precio: precio.value,
            stock: stock.value
        })
    })
    .then( response => response.json()) //Convertir la respuesta a JSON
    .then( response => location.reload()) //Recargar la página
}
    modalArticulo.hide(); //Ocultar el modal
});
