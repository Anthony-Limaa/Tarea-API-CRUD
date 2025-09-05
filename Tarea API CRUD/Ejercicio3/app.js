const express = require('express');
const logger = require('./logger'); // Importamos el middleware de logging

const app = express();
const PORT = process.env.PORT || 3000;

// Usar el middleware de logging GLOBALMENTE
app.use(logger);

// Middleware para parsear JSON
app.use(express.json());

// Ruta de ejemplo: listar tareas
app.get('/tareas', (req, res) => {
  res.json({
    tareas: [
      { id: 1, nombre: 'Aprender Node.js' },
      { id: 2, nombre: 'Hacer la tarea' }
    ]
  });
});

// Ruta de ejemplo: crear tarea
app.post('/tareas', (req, res) => {
  res.status(201).json({
    mensaje: 'Tarea creada exitosamente',
    tarea: req.body
  });
});

// Ruta no implementada (para ver otros métodos)
app.delete('/tareas/:id', (req, res) => {
  res.json({ mensaje: `Tarea ${req.params.id} eliminada` });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`📝 Todos los accesos se registrarán con fecha y hora`);
});