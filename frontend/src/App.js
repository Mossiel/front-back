// frontend/src/App.js
// Componente principal que se conecta con el Backend

import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Estados para almacenar los datos que llegan del backend
  const [usuarios, setUsuarios] = useState([]);      // Lista de usuarios
  const [saludo, setSaludo] = useState('');          // Mensaje de saludo
  const [cargando, setCargando] = useState(true);    // Para mostrar estado de carga
  const [error, setError] = useState(null);          // Para manejar errores

  // useEffect se ejecuta cuando el componente se monta
  // Es aquí donde hacemos la petición al backend
  useEffect(() => {
    // Llamamos a dos endpoints del backend
    traerDatos();
    traerSaludo();
  }, []); // [] significa que se ejecuta solo una vez al cargar

  // Función para obtener la lista de usuarios
  const traerDatos = async () => {
    try {
      // Hacemos una petición GET al backend
      // El endpoint está en: http://localhost:5000/api/usuarios
      console.log(' Enviando petición al backend...');
      
      const respuesta = await fetch('http://localhost:5000/api/usuarios');
      
      // Verificar si la respuesta fue exitosa
      if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
      }
      
      // Convertir la respuesta a JSON
      const datos = await respuesta.json();
      
      console.log(' Datos recibidos del backend:', datos);
      
      // Guardar los datos en el estado
      setUsuarios(datos.datos);
      setCargando(false);
      
    } catch (error) {
      console.error('❌ Error al conectar con el backend:', error);
      setError('Error al conectar con el servidor. ¿Está encendido el backend?');
      setCargando(false);
    }
  };

  // Función para obtener el saludo del backend
  const traerSaludo = async () => {
    try {
      const respuesta = await fetch('http://localhost:5000/api/saludo');
      const datos = await respuesta.json();
      setSaludo(datos.mensaje);
    } catch (error) {
      console.error('Error al obtener saludo:', error);
    }
  };

  // Función para refrescar los datos manualmente
  const refrescar = () => {
    setCargando(true);
    setError(null);
    traerDatos();
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🚀 Aplicación Full Stack</h1>
        <p>Frontend (React) + Backend (Node.js/Express)</p>
      </header>

      <div className="container">
        {/* Sección de saludo */}
        <section className="saludo-section">
          <h2>Mensaje del Backend:</h2>
          <div className="saludo-box">
            <p>{saludo || 'Cargando...'}</p>
          </div>
        </section>

        {/* Sección de usuarios */}
        <section className="usuarios-section">
          <div className="seccion-header">
            <h2>Usuarios desde la API:</h2>
            <button onClick={refrescar} className="btn-refrescar">
              🔄 Refrescar
            </button>
          </div>

          {/* Mostrar estado de carga */}
          {cargando && <p className="cargando">⏳ Cargando datos del backend...</p>}

          {/* Mostrar error si hay */}
          {error && <p className="error">❌ {error}</p>}

          {/* Mostrar lista de usuarios */}
          {!cargando && usuarios.length > 0 && (
            <div className="usuarios-list">
              {usuarios.map((usuario) => (
                <div key={usuario.id} className="usuario-card">
                  <h3>{usuario.nombre}</h3>
                  <p>
                    <strong>ID:</strong> {usuario.id}
                  </p>
                  <p>
                    <strong>Email:</strong> {usuario.email}
                  </p>
                </div>
              ))}
            </div>
          )}

          {!cargando && usuarios.length === 0 && !error && (
            <p className="sin-datos">No hay usuarios disponibles</p>
          )}
        </section>

        {/* Sección educativa */}
        <section className="info-section">
          <h2>📚 ¿Cómo funciona?</h2>
          <ol>
            <li>
              <strong>Frontend (React):</strong> Cuando cargas esta página, React se
              ejecuta en tu navegador
            </li>
            <li>
              <strong>Petición HTTP:</strong> React hace una petición GET a
              http://localhost:5000/api/usuarios
            </li>
            <li>
              <strong>Backend (Express):</strong> El servidor recibe la petición y
              responde con los datos en JSON
            </li>
            <li>
              <strong>Renderizado:</strong> React recibe los datos y actualiza la
              pantalla
            </li>
          </ol>
          <p className="nota">
            💡 Abre la consola (F12) para ver los logs de las peticiones
          </p>
        </section>
      </div>
    </div>
  );
}

export default App;
