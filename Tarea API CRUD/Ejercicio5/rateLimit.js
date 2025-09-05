// Almacenamos el número de peticiones por IP
const solicitudesPorIP = new Map();

// Tiempo de ventana en milisegundos (1 minuto)
const VENTANA_TIEMPO = 60 * 1000;
const LIMITE_PETICIONES = 5;

const rateLimit = (req, res, next) => {
  // Obtener IP del cliente
  const ip = req.ip || req.connection.remoteAddress;
  const ipLimpia = ip.replace(/^::ffff:/, ''); // Para manejar IPv6-mapped IPv4

  // Obtener la hora actual
  const ahora = Date.now();

  // Si no hay registro para esta IP, creamos uno
  if (!solicitudesPorIP.has(ipLimpia)) {
    solicitudesPorIP.set(ipLimpia, []);
  }

  // Obtenemos el historial de peticiones de esta IP
  const historial = solicitudesPorIP.get(ipLimpia);

  // Filtramos solo las peticiones dentro de la ventana de tiempo (último minuto)
  const peticionesRecientes = historial.filter(timestamp => timestamp > ahora - VENTANA_TIEMPO);

  // Actualizamos el historial con las peticiones recientes
  solicitudesPorIP.set(ipLimpia, peticionesRecientes);

  // Verificamos si se excedió el límite
  if (peticionesRecientes.length >= LIMITE_PETICIONES) {
    return res.status(429).json({
      error: 'Demasiadas peticiones, intente más tarde'
    });
  }

  // Si está dentro del límite, agregamos esta petición al historial
  peticionesRecientes.push(ahora);

  // Continuamos al siguiente middleware
  next();
};

module.exports = rateLimit;