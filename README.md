# API RESTful CRUD con Node.js, Express y MySQL

Proyecto CRUD básico desarrollado con **Node.js**, **Express**, **MySQL**, **HTML**, **Bootstrap** y **JavaScript Fetch API**.

La aplicación permite gestionar artículos desde una interfaz web sencilla, realizando operaciones de creación, lectura, actualización y eliminación de datos.

## Vista previa

![Vista previa del CRUD](assets/crud-preview.png)

## Tecnologías utilizadas

* Node.js
* Express
* MySQL
* JavaScript
* Fetch API
* HTML5
* Bootstrap 5
* AlertifyJS

## Funcionalidades

* Mostrar artículos almacenados en una base de datos MySQL.
* Crear nuevos artículos desde un formulario.
* Editar artículos existentes mediante un modal.
* Eliminar artículos con confirmación.
* Conectar el frontend con una API REST usando `fetch`.
* Actualizar la tabla tras realizar cambios en la base de datos.

## Campos del artículo

Cada artículo contiene los siguientes datos:

```text
ID
Descripción
Precio
Stock
```

## Endpoints principales

```text
GET     /api/articulos
GET     /api/articulos/:id
POST    /api/articulos
PUT     /api/articulos/:id
DELETE  /api/articulos/:id
```

## Estructura del proyecto

```text
API_Restful_Node_Js_Express/
│
├── assets/
│   └── crud-preview.png
│
├── app.js
├── index.html
├── code.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Instalación

Clona el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entra en la carpeta del proyecto:

```bash
cd API_Restful_Node_Js_Express
```

Instala las dependencias:

```bash
npm install
```

## Ejecución

Inicia el servidor:

```bash
node app
```

El servidor se ejecutará en:

```text
http://localhost:3000
```

La API de artículos estará disponible en:

```text
http://localhost:3000/api/articulos
```

## Base de datos

El proyecto necesita una base de datos MySQL con una tabla llamada `articulos`.

Ejemplo de estructura:

```sql
CREATE TABLE articulos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    descripcion VARCHAR(255) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);
```

## Notas de desarrollo

Durante el desarrollo se trabajaron operaciones CRUD completas conectando frontend y backend.

Algunos puntos importantes del proyecto:

* El frontend usa `fetch` para comunicarse con la API.
* El modal de Bootstrap se reutiliza para crear y editar artículos.
* El campo `precio` se maneja como valor numérico.
* Las operaciones `PUT` y `DELETE` usan el `id` del artículo seleccionado.
* Después de crear, editar o eliminar, la página se recarga para mostrar los datos actualizados.

## Estado del proyecto

Proyecto funcional usado como práctica de desarrollo backend y frontend para reforzar:

* APIs REST propia.
* Rutas con Express.
* Conexión con MySQL.
* Manipulación del DOM.
* Peticiones HTTP con JavaScript.
* Uso básico de Bootstrap en interfaces CRUD.

## Autor

Javi Sánchez
