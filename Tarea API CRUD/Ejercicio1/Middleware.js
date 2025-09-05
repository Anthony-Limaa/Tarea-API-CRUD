// Clave API (usa variables de entorno en producción)
const API_KEY = process.env.API_KEY || 'mi-clave-secreta-123';

const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];

  // Verificar si no se envió la clave
  if (!apiKey) {
    return res.status(401).json({
      error: 'Acceso denegado. Falta la clave API en el encabezado "x-api-key".',
    });
  }

  // Verificar si la clave es incorrecta
  if (apiKey !== API_KEY) {
    return res.status(403).json({
      error: 'Acceso denegado. Clave API inválida.',
    });
  }

  // Si es válida, continúa al siguiente middleware o ruta
  next();
};

module.exports = authenticateApiKey;