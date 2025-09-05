const IP_PERMITIDA = '127.0.0.1'; // Solo localhost

const verificarIP = (req, res, next) => {
  const clienteIP = req.ip || req.connection.remoteAddress;

  // Express normaliza req.ip, pero si no está, usamos remoteAddress
  const ipLimpia = clienteIP.replace(/^::ffff:/, ''); // Para manejar IPv6-mapped IPv4

  if (ipLimpia !== IP_PERMITIDA) {
    return res.status(403).json({
      error: `Acceso denegado. IP ${ipLimpia} no está permitida.`,
    });
  }

  // Si la IP es válida, continúa
  next();
};

module.exports = verificarIP;