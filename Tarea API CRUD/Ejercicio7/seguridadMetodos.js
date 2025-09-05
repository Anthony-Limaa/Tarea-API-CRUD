const bloquearMetodos = (req, res, next) => {
  const metodoProhibido = ['PATCH', 'OPTIONS'];

  if (metodoProhibido.includes(req.method)) {
    return res.status(405).json({
      error: 'Método no permitido'
    });
  }

  // Si el método no está prohibido, continúa
  next();
};

module.exports = bloquearMetodos;