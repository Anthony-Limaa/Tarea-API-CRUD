const express = require('express');
const rateLimit = require('./rateLimit');

const app = express();
const PORT = process.env.PORT || 3000;

// Aplicar el middleware de rate limit a TODAS las rutas
app.use(rateLimit);

// Ruta de ejemplo
app.get('/datos', (req, res) => {
  res.json({
    mensaje: 'Datos obtenidos con éxito',
    ip: req.ip,
    info: 'Este endpoint está protegido contra demasiadas peticiones'
  });
});

// Otra ruta (también protegida)
app.post('/tareas', (req, res) => {
  res.status(201).json({
    mensaje: 'Tarea creada',
    cuerpo: req.body
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Manejo de errores generales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal.' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`🔒 Límite: 5 peticiones por minuto por IP`);
  console.log(`💡 Usa curl rápido para probar el límite`);
});