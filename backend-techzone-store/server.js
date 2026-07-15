const express = require("express");
const cors = require("cors");

const logger = require("./middlewares/logger");
const productosRoutes = require("./routes/productos.routes");

const app = express();
const PORT = 3000;

// // Inicialización del servidor

app.use(cors());
app.use(express.json());
app.use(logger);

// Ruta principal para verificar el funcionamiento de la API

app.get("/", (req, res) => {
  res.status(200).json({ mensaje: "API TechZone-Store funcionando correctamente 🚀" });
});

// Rutas de productos
app.use("/productos", productosRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada" });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ mensaje: "Error interno del servidor" });
});

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
