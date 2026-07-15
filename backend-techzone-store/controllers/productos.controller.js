const { productos, getNextId } = require("../data/productos");

// Función de validación de un producto
// Retorna un arreglo con los mensajes de error encontrados (vacío si es válido)
function validarProducto(body, { parcial = false } = {}) {
  const errores = [];
  const { nombre, categoria, precio, stock } = body;

  if (!parcial || nombre !== undefined) {
    if (!nombre || String(nombre).trim() === "") {
      errores.push("El nombre no puede estar vacío.");
    }
  }

  if (!parcial || categoria !== undefined) {
    if (!categoria || String(categoria).trim() === "") {
      errores.push("La categoría no puede estar vacía.");
    }
  }

  if (!parcial || precio !== undefined) {
    if (precio === undefined || precio === null || Number(precio) <= 0) {
      errores.push("El precio debe ser mayor a cero.");
    }
  }

  if (!parcial || stock !== undefined) {
    if (stock === undefined || stock === null || Number(stock) < 0) {
      errores.push("El stock no puede ser negativo.");
    }
  }

  return errores;
}

// GET /productos - Obtener todos los productos
function obtenerProductos(req, res) {
  try {
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor", error: error.message });
  }
}

// GET /productos/:id - Obtener un producto por ID
function obtenerProductoPorId(req, res) {
  try {
    const id = Number(req.params.id);
    const producto = productos.find((p) => p.id === id);

    if (!producto) {
      return res.status(404).json({ mensaje: `No se encontró un producto con id ${id}` });
    }

    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor", error: error.message });
  }
}

// POST /productos - Crear un nuevo producto
function crearProducto(req, res) {
  try {
    const errores = validarProducto(req.body);

    if (errores.length > 0) {
      return res.status(400).json({ mensaje: "Datos inválidos", errores });
    }

    const { nombre, categoria, precio, stock } = req.body;

    const nuevoProducto = {
      id: getNextId(),
      nombre: nombre.trim(),
      categoria: categoria.trim(),
      precio: Number(precio),
      stock: Number(stock),
    };

    productos.push(nuevoProducto);
    res.status(201).json(nuevoProducto);
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor", error: error.message });
  }
}

// PUT /productos/:id - Actualizar un producto existente
function actualizarProducto(req, res) {
  try {
    const id = Number(req.params.id);
    const index = productos.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ mensaje: `No se encontró un producto con id ${id}` });
    }

    const errores = validarProducto(req.body);

    if (errores.length > 0) {
      return res.status(400).json({ mensaje: "Datos inválidos", errores });
    }

    const { nombre, categoria, precio, stock } = req.body;

    productos[index] = {
      ...productos[index],
      nombre: nombre.trim(),
      categoria: categoria.trim(),
      precio: Number(precio),
      stock: Number(stock),
    };

    res.status(200).json(productos[index]);
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor", error: error.message });
  }
}

// DELETE /productos/:id - Eliminar un producto
function eliminarProducto(req, res) {
  try {
    const id = Number(req.params.id);
    const index = productos.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json({ mensaje: `No se encontró un producto con id ${id}` });
    }

    const eliminado = productos.splice(index, 1)[0];
    res.status(200).json({ mensaje: "Producto eliminado correctamente", producto: eliminado });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor", error: error.message });
  }
}

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
