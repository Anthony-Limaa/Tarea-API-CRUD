const express = require('express');
const validarTarea = require('./validarTarea');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Almacenamiento temporal (simulación de base de datos)
let tareas = [
  { id: 1, titulo: 'Aprender Node.js' },
  { id: 2, titulo: 'Hacer ejercicio' }
];

// Ruta: obtener todas las tareas
app.get('/tareas', (req, res) => {
  res.json({ tareas });
});

// Ruta: crear una nueva tarea (con middleware de validación)
app.post('/tareas', validarTarea, (req, res) => {
  const { titulo } = req.body;
  const nuevaTarea = {
    id: tareas.length + 1,
    titulo: titulo.trim()
  };

  tareas.push(nuevaTarea);

  res.status(201).json({
    mensaje: 'Tarea creada exitosamente',
    tarea: nuevaTarea
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
  console.log(`📝 Endpoint POST /tareas valida que el título tenga al menos 5 caracteres`);
});