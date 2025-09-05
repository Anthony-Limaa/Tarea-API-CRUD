const validarTarea = (req, res, next) => {
  const { titulo } = req.body;

  // Verificar si el campo 'titulo' existe
  if (!titulo) {
    return res.status(400).json({
      error: 'Falta el campo "titulo" en la solicitud.'
    });
  }

  // Verificar longitud mínima
  if (typeof titulo !== 'string' || titulo.trim().length < 5) {
    return res.status(400).json({
      error: 'El titulo debe tener al menos 5 caracteres'
    });
  }

  // Si es válido, continuamos
  next();
};

module.exports = validarTarea;