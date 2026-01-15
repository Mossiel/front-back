// backend/server.js
// Este es el servidor Backend con Express

const express = require('express');
const cors = require('cors');

// Crear la aplicación Express
const app = express();

// Middleware - CORS permite que frontend acceda a la API
app.use(cors());
app.use(express.json());

// Datos de ejemplo
const usuarios = [
  { id: 1, nombre: 'Juan', email: 'juan@example.com' },
  { id: 2, nombre: 'María', email: 'maria@example.com' },
  { id: 3, nombre: 'Carlos', email: 'carlos@example.com' }
];

// ENDPOINT 1: GET - Obtener todos los usuarios
// Cuando el frontend hace una petición GET a /api/usuarios, respondemos con la lista
app.get('/api/usuarios', (req, res) => {
  console.log('Te Burlaste caballo, Petición recibida: GET /api/usuarios');
  
  // Respondemos con los datos en formato JSON
  res.json({
    mensaje: 'Lista de usuarios obtenida correctamente',
    datos: usuarios,
    cantidad: usuarios.length
  });
});

// ENDPOINT 2: GET - Obtener un usuario por ID
// Ejemplo: GET /api/usuarios/1
app.get('/api/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  
  if (usuario) {
    res.json({
      mensaje: 'Usuario encontrado',
      dato: usuario
    });
  } else {
    res.status(404).json({
      mensaje: 'Usuario no encontrado'
    });
  }
});

// ENDPOINT 3: Endpoint simple de prueba
app.get('/api/saludo', (req, res) => {
  res.json({
    mensaje: '¡Hola desde el backend!',
    timestamp: new Date().toLocaleString('es-ES')
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada'
  });
});

// Configurar puerto
const PORT = process.env.PORT || 5000;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(` Servidor Backend ejecutándose en: http://localhost:${PORT}`);
  console.log(` Endpoints disponibles:`);
  console.log(`   - GET http://localhost:${PORT}/api/usuarios`);
  console.log(`   - GET http://localhost:${PORT}/api/usuarios/:id`);
  console.log(`   - GET http://localhost:${PORT}/api/saludo`);
});
