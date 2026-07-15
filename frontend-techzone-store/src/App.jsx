import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import FormularioProducto from "./components/FormularioProducto";
import TablaProductos from "./components/TablaProductos";
import Footer from "./components/Footer";
import {
  getProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "./services/api";
import "./App.css";

function App() {
  const [productos, setProductos] = useState([]);
  const [productoEditar, setProductoEditar] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      setCargando(true);
      const respuesta = await getProductos();
      setProductos(respuesta.data);
    } catch (error) {
      mostrarMensaje("error", "No se pudo conectar con el servidor backend.");
    } finally {
      setCargando(false);
    }
  };

  const mostrarMensaje = (tipo, texto) => {
    setMensaje({ tipo, texto });
    setTimeout(() => setMensaje(null), 3000);
  };

  const handleGuardar = async (producto) => {
    try {
      await crearProducto(producto);
      mostrarMensaje("exito", "Producto creado correctamente.");
      cargarProductos();
    } catch (error) {
      mostrarMensaje("error", obtenerMensajeError(error));
    }
  };

  const handleActualizar = async (id, producto) => {
    try {
      await actualizarProducto(id, producto);
      mostrarMensaje("exito", "Producto actualizado correctamente.");
      setProductoEditar(null);
      cargarProductos();
    } catch (error) {
      mostrarMensaje("error", obtenerMensajeError(error));
    }
  };

  const handleEliminar = async (id) => {
    const confirmar = window.confirm("¿Está seguro de eliminar este producto?");
    if (!confirmar) return;

    try {
      await eliminarProducto(id);
      mostrarMensaje("exito", "Producto eliminado correctamente.");
      cargarProductos();
    } catch (error) {
      mostrarMensaje("error", obtenerMensajeError(error));
    }
  };

  const obtenerMensajeError = (error) => {
    if (error.response && error.response.data && error.response.data.mensaje) {
      return error.response.data.mensaje;
    }
    return "Ocurrió un error al comunicarse con el servidor.";
  };

  return (
    <div className="app">
      <Navbar titulo="TechZone-Store" />

      {mensaje && <div className={`alerta alerta-${mensaje.tipo}`}>{mensaje.texto}</div>}

      <FormularioProducto
        productoEditar={productoEditar}
        onGuardar={handleGuardar}
        onActualizar={handleActualizar}
        onCancelar={() => setProductoEditar(null)}
      />

      <main className="contenido">
        {cargando ? (
          <p className="cargando">Cargando productos...</p>
        ) : (
          <TablaProductos
            productos={productos}
            onEditar={setProductoEditar}
            onEliminar={handleEliminar}
          />
        )}
      </main>

      <Footer nombreEstudiante="Bastian Alfredo Guzman Castillo" />
    </div>
  );
}

export default App;
