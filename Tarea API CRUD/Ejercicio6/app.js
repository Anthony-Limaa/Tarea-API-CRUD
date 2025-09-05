const express = require('express');
const normalizarDatos = require('./normalizarDatos');

const app = express();
const PORT = process.env.PORT || 3000;

// Usamos el middleware global para parsear JSON
app.use(express.json());

// Aplicamos el middleware de normalización ANTES de las rutas
app.use(normalizarDatos);

// Simulación de base de datos
let tareas = [
  { id: 1, titulo: 'aprender node.js' },
  { id: 2, titulo: 'hacer ejercicio' }
];

// Obtener todas las tareas
app.get('/tareas', (req, res) => {
  res.json({ tareas });
});

// Crear una nueva tarea (el título ya viene normalizado)
app.post('/tareas', (req, res) => {
  const { titulo } = req.body;

  // Validación básica: título requerido
  if (!titulo) {
    return res.status(400).json({
      error: 'El campo "titulo" es obligatorio.'
    });
  }

  const nuevaTarea = {
    id: tareas.length + 1,
    titulo // ya está en minúsculas y sin espacios extra
  };

  tareas.push(nuevaTarea);

  res.status(201).json({
    mensaje: 'Tarea creada y normalizada',
    tarea: nuevaTarea
  });
});

// Actualizar una tarea
app.put('/tareas/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({
      error: 'Tarea no encontrada'
    });
  }

  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({
      error: 'El campo "titulo" es obligatorio para actualizar.'
    });
  }

  tarea.titulo = titulo; // ya normalizado por el middleware

  res.json({
    mensaje: 'Tarea actualizada',
    tarea
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`🧹 Middleware activo: normaliza 'titulo' a minúsculas y sin espacios extra`);
});