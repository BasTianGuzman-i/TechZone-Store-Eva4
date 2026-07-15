// Componente Producto - representa una fila de la tabla de productos
// Props:
//  - producto: objeto con los datos del producto
//  - onEditar: función que se ejecuta al hacer click en Editar
//  - onEliminar: función que se ejecuta al hacer click en Eliminar
function Producto({ producto, onEditar, onEliminar }) {
  return (
    <tr>
      <td>{producto.id}</td>
      <td>{producto.nombre}</td>
      <td>{producto.categoria}</td>
      <td>${producto.precio.toLocaleString("es-CL")}</td>
      <td>{producto.stock}</td>
      <td>
        <button className="btn-accion btn-editar" onClick={() => onEditar(producto)}>
          Editar
        </button>
      </td>
      <td>
        <button className="btn-accion btn-eliminar" onClick={() => onEliminar(producto.id)}>
          Eliminar
        </button>
      </td>
    </tr>
  );
}

export default Producto;
