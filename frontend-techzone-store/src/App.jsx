import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import FormularioProducto from "./components/FormularioProducto";
import TablaProductos from "./components/TablaProductos";
import Footer from "./components/Footer";
import {
  getProductos,
  getProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "./services/api";
import "./App.css";

function App() {
  const [busquedaId, setBusquedaId] = useState("");
  const [productosMostrados, setProductosMostrados] = useState([]);
  const [buscando, setBuscando] = useState(false);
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
    setProductosMostrados(respuesta.data); // <-- agregar esta línea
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
  const handleBuscarPorId = async () => {
  if (!busquedaId.trim()) {
    mostrarMensaje("error", "Ingresa un ID para buscar.");
    return;
  }

  try {
    setBuscando(true);
    const respuesta = await getProductoPorId(busquedaId.trim());
    setProductosMostrados([respuesta.data]);
  } catch (error) {
    setProductosMostrados([]);
    mostrarMensaje("error", `No se encontró un producto con ID ${busquedaId}.`);
  }
};

const handleMostrarTodos = () => {
  setBusquedaId("");
  setBuscando(false);
  setProductosMostrados(productos);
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

      <div className="buscador-id">
        <input
          type="text"
          placeholder="Buscar por ID..."
          value={busquedaId}
          onChange={(e) => setBusquedaId(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleBuscarPorId();
            }
         }}
      />
        <button onClick={handleBuscarPorId} className="btn btn-guardar">
          Buscar
        </button>
        {buscando && (
          <button onClick={handleMostrarTodos} className="btn btn-cancelar">
            Mostrar todos
          </button>
        )}
      </div>

      <main className="contenido">
        {cargando ? (
          <p className="cargando">Cargando productos...</p>
        ) : (
          <TablaProductos
            productos={productosMostrados}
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
