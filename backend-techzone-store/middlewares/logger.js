// Middleware Logger
// Muestra en consola: Método HTTP, Ruta, Fecha y hora
// Ejemplo de salida: GET /productos 07-07-2026 15:30

function logger(req, res, next) {
  const ahora = new Date();

  const dia = String(ahora.getDate()).padStart(2, "0");
  const mes = String(ahora.getMonth() + 1).padStart(2, "0");
  const anio = ahora.getFullYear();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");

  const fechaFormateada = `${dia}-${mes}-${anio} ${horas}:${minutos}`;

  console.log(`${req.method} ${req.originalUrl} ${fechaFormateada}`);

  next();
}

module.exports = logger;
