const logger = (req, res, next) => {
  // Obtener fecha y hora actual
  const ahora = new Date();
  const formatoFecha = ahora.toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).replace(/\//g, '-'); // Cambia formato de 30/08/2025 a 30-08-2025

  // Extraemos método y ruta
  const metodo = req.method;
  const ruta = req.path;

  // Imprimimos el log en consola
  console.log(`${metodo} ${ruta} - ${formatoFecha}`);

  // Continuamos con el siguiente middleware/ruta
  next();
};

module.exports = logger;