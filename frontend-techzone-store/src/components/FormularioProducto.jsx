import { useState, useEffect } from "react";
import "./FormularioProducto.css";

const valoresIniciales = { nombre: "", categoria: "", precio: "", stock: "" };

function FormularioProducto({ productoEditar, onGuardar, onActualizar, onCancelar }) {
  const [form, setForm] = useState(valoresIniciales);
  const [errores, setErrores] = useState([]);

  useEffect(() => {
    if (productoEditar) {
      setForm({
        nombre: productoEditar.nombre,
        categoria: productoEditar.categoria,
        precio: productoEditar.precio,
        stock: productoEditar.stock,
      });
    } else {
      setForm(valoresIniciales);
    }
    setErrores([]);
  }, [productoEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validar = () => {
    const nuevosErrores = [];

    if (!form.nombre || form.nombre.trim() === "") {
      nuevosErrores.push("Nombre vacío.");
    }
    if (!form.categoria || form.categoria.trim() === "") {
      nuevosErrores.push("Categoría vacía.");
    }
    if (form.precio === "" || Number(form.precio) <= 0) {
      nuevosErrores.push("Precio incorrecto.");
    }
    if (form.stock === "" || Number(form.stock) < 0) {
      nuevosErrores.push("Stock negativo.");
    }

    setErrores(nuevosErrores);
    return nuevosErrores.length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validar()) return;

    const productoFinal = {
      nombre: form.nombre.trim(),
      categoria: form.categoria.trim(),
      precio: Number(form.precio),
      stock: Number(form.stock),
    };

    if (productoEditar) {
      onActualizar(productoEditar.id, productoFinal);
    } else {
      onGuardar(productoFinal);
    }

    setForm(valoresIniciales);
  };

  const handleCancelar = () => {
    setForm(valoresIniciales);
    setErrores([]);
    onCancelar();
  };

  return (
    <form className="formulario-producto" onSubmit={handleSubmit}>
      <h2>{productoEditar ? "Editar Producto" : "Nuevo Producto"}</h2>

      <div className="campo">
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej: Mouse Inalámbrico"
        />
      </div>

      <div className="campo">
        <label htmlFor="categoria">Categoría</label>
        <input
          type="text"
          id="categoria"
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
          placeholder="Ej: Periféricos"
        />
      </div>

      <div className="campo">
        <label htmlFor="precio">Precio</label>
        <input
          type="number"
          id="precio"
          name="precio"
          value={form.precio}
          onChange={handleChange}
          placeholder="Ej: 12990"
        />
      </div>

      <div className="campo">
        <label htmlFor="stock">Stock</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          placeholder="Ej: 10"
        />
      </div>

      {errores.length > 0 && (
        <ul className="errores">
          {errores.map((err, i) => (
            <li key={i}>{err}</li>
          ))}
        </ul>
      )}

      <div className="botones">
        <button type="submit" className="btn btn-guardar">
          {productoEditar ? "Actualizar" : "Guardar"}
        </button>
        <button type="button" className="btn btn-cancelar" onClick={handleCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

export default FormularioProducto;
