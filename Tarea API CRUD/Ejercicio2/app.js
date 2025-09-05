const express = require('express');
const verificarIP = require('./MiddlewareIP'); // Importamos el middleware

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta pública (pero con verificación de IP)
app.get('/', verificarIP, (req, res) => {
  res.json({
    message: '✅ Acceso permitido desde IP local.',
    'Tu IP': req.ip,
    info: 'Este recurso solo está disponible desde 127.0.0.1',
  });
});

// Ruta de ejemplo POST (también protegida)
app.post('/datos', verificarIP, (req, res) => {
  res.json({
    message: 'Datos recibidos con éxito (solo desde localhost)',
    body: req.body,
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`🔒 Solo permite peticiones desde 127.0.0.1`);
});