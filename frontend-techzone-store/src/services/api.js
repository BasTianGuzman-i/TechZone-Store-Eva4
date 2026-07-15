import axios from "axios";

const API_URL = "http://localhost:3000/productos";

// Obtener todos los productos
export const getProductos = () => axios.get(API_URL);

// Obtener un producto por ID
export const getProductoPorId = (id) => axios.get(`${API_URL}/${id}`);

// Crear un nuevo producto
export const crearProducto = (producto) => axios.post(API_URL, producto);

// Actualizar un producto existente
export const actualizarProducto = (id, producto) =>
  axios.put(`${API_URL}/${id}`, producto);

// Eliminar un producto
export const eliminarProducto = (id) => axios.delete(`${API_URL}/${id}`);
