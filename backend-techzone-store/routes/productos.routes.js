const express = require("express");
const router = express.Router();

const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} = require("../controllers/productos.controller");

// GET /productos - Obtener todos los productos
router.get("/", obtenerProductos);

// GET /productos/:id - Obtener un producto por ID
router.get("/:id", obtenerProductoPorId);

// POST /productos - Crear un nuevo producto
router.post("/", crearProducto);

// PUT /productos/:id - Actualizar un producto existente
router.put("/:id", actualizarProducto);

// DELETE /productos/:id - Eliminar un producto
router.delete("/:id", eliminarProducto);

module.exports = router;
