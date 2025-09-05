const express = require('express');
const authenticateApiKey = require('./Middleware'); // Importamos el middleware

const app = express();
const PORT = process.env.PORT || 3000;

// Ruta pública (sin autenticación)
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API. Usa /protegido con x-api-key para acceder a contenido seguro.' });
});

// Ruta protegida (usa el middleware)
app.get('/protegido', authenticateApiKey, (req, res) => {
  res.json({
    message: '✅ Acceso concedido. Estás viendo un recurso protegido.',
    data: 'Información sensible aquí.'
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`💡 Usa curl o Postman para probar con x-api-key`);
});