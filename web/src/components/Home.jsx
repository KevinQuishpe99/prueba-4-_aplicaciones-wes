import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Home({ usuario }) {
  const [canchas, setCanchas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCanchas();
  }, []);

  const fetchCanchas = async () => {
    try {
      const response = await axios.get('/api/canchas');
      setCanchas(response.data);
    } catch (error) {
      console.error('Error al obtener canchas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando canchas...</div>;
  }

  return (
    <div className="home">
      <h1>🏟️ Bienvenido al Sistema de Reservas</h1>
      
      {usuario ? (
        <div className="welcome-message">
          <p>¡Hola {usuario.correo}! Puedes reservar una cancha ahora mismo.</p>
        </div>
      ) : (
        <div className="welcome-message">
          <p>Inicia sesión para poder reservar canchas.</p>
        </div>
      )}

      <div className="canchas-grid">
        <h2>Canchas Disponibles</h2>
        {canchas.map((cancha) => (
          <div key={cancha.id} className="cancha-card">
            <h3>{cancha.nombre}</h3>
            <p>Capacidad: {cancha.capacidad} personas</p>
            <p>Estado: {cancha.Estado?.estado || 'Disponible'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
