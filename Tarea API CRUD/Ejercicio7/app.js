const express = require('express');
const bloquearMetodos = require('./seguridadMetodos');

const app = express();
const PORT = process.env.PORT || 3000;

// Aplicar el middleware de seguridad ANTES de cualquier ruta
app.use(bloquearMetodos);

// Middleware para parsear JSON
app.use(express.json());

// Simulación de base de datos
let tareas = [
  { id: 1, titulo: 'aprender express' }
];

// GET - Permitido
app.get('/tareas', (req, res) => {
  res.json({ tareas });
});

// POST - Permitido
app.post('/tareas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ error: 'El campo "titulo" es obligatorio.' });
  }

  const nueva = {
    id: tareas.length + 1,
    titulo
  };
  tareas.push(nueva);

  res.status(201).json({ tarea: nueva });
});

// PUT - Permitido (por ejemplo, actualizar)
app.put('/tareas/:id', (req, res) => {
  res.json({
    mensaje: `Tarea ${req.params.id} actualizada`,
    titulo: req.body.titulo
  });
});

// DELETE - Permitido
app.delete('/tareas/:id', (req, res) => {
  res.json({ mensaje: `Tarea ${req.params.id} eliminada` });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Manejo de errores (para capturar otros errores)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal.' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`🛡️  Middleware activo: bloquea métodos PATCH y OPTIONS`);
  console.log(`📌 Usa curl para probar con PATCH u OPTIONS`);
});