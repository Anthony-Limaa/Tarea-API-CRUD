const normalizarDatos = (req, res, next) => {
  // Verificamos si existe el cuerpo y el campo 'titulo'
  if (req.body && typeof req.body.titulo === 'string') {
    // Normalizamos: minúsculas + eliminar espacios extra
    req.body.titulo = req.body.titulo.trim().toLowerCase();
  }

  // Si no hay 'titulo', o no es string, igual continuamos (puede ser opcional en otras rutas)
  next();
};

module.exports = normalizarDatos;