// Simulación de base de datos en memoria
// Cada producto: { id, nombre, categoria, precio, stock }

const productos = [
  { id: 1, nombre: "Mouse Inalámbrico", categoria: "Periféricos", precio: 12990, stock: 25 },
  { id: 2, nombre: "Teclado Mecánico", categoria: "Periféricos", precio: 34990, stock: 15 },
  { id: 3, nombre: 'Monitor 24"', categoria: "Pantallas", precio: 129990, stock: 8 },
  { id: 4, nombre: "Notebook Lenovo", categoria: "Computadores", precio: 599990, stock: 5 },
];

// Contador para generar IDs autoincrementales
let nextId = productos.length + 1;

function getNextId() {
  return nextId++;
}

module.exports = { productos, getNextId };
