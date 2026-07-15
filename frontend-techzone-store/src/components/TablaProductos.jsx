import Producto from "./Producto";
import "./TablaProductos.css";

// Componente TablaProductos
// Props:
//  - productos: arreglo de productos a mostrar
//  - onEditar: función para editar un producto
//  - onEliminar: función para eliminar un producto
function TablaProductos({ productos, onEditar, onEliminar }) {
  return (
    <div className="tabla-container">
      <table className="tabla-productos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Editar</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {productos.length === 0 ? (
            <tr>
              <td colSpan="7" className="sin-datos">
                No hay productos registrados.
              </td>
            </tr>
          ) : (
            productos.map((producto) => (
              <Producto
                key={producto.id}
                producto={producto}
                onEditar={onEditar}
                onEliminar={onEliminar}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TablaProductos;
