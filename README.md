# TECHZONE-STORE

Sistema de gestión de productos desarrollado con Node.js, Express y un Frontend conectado mediante API.

Este proyecto corresponde a la continuación y mejora del sistema desarrollado en la Evaluación 3, incorporando las funcionalidades y requisitos solicitados para la Evaluación 4.

## Instalación

Instala las dependencias en cada carpeta del proyecto.

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

---

## Ejecutar el Backend

Desde la carpeta **backend-techzone-store**:

```bash
npm start
```

o

```bash
npm run dev
```

El servidor iniciará en:

```
http://localhost:3000
```

## Ejecutar el Frontend

Abre una nueva terminal.

Desde la carpeta **frontend-techzone-store** ejecuta:

```bash
npm run dev
```

Luego abre el navegador en la dirección indicada por la consola, normalmente:

```
http://localhost:5173
```

o

```
http://localhost:3000
```

## Funcionalidades

* Ver productos.
* Buscar producto por ID.
* Agregar productos.
* Editar productos.
* Eliminar productos.
* Validación de datos.
* API REST con Express.

## Tecnologías utilizadas

* Node.js
* Express
* JavaScript
* HTML
* CSS
* Fetch API

## API

### Obtener todos los productos

`GET /productos`

### Obtener un producto

`GET /productos/:id`

### Crear producto

`POST /productos`

### Actualizar producto

`PUT /productos/:id`

### Eliminar producto

`DELETE /productos/:id`

## Autor

Proyecto desarrollado por:

**Bastian Alfredo Guzmán Castillo**
