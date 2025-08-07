import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home({ user }) {
  const [canchas, setCanchas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCanchas();
  }, []);

  const fetchCanchas = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/canchas');
      setCanchas(response.data);
    } catch (error) {
      console.error('Error al cargar canchas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Cargando canchas...</div>;
  }

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Sistema de Reservas de Canchas</h1>
        <p>Bienvenido al sistema de reservas deportivas</p>
        
        {user ? (
          <div style={{ marginTop: '20px' }}>
            <Link to="/reserva" className="btn btn-primary" style={{ marginRight: '10px' }}>
              Reservar Cancha
            </Link>
            <Link to="/mis-reservas" className="btn btn-success">
              Ver Mis Reservas
            </Link>
          </div>
        ) : (
          <div style={{ marginTop: '20px' }}>
            <Link to="/login" className="btn btn-primary">
              Iniciar Sesión para Reservar
            </Link>
          </div>
        )}
      </div>

      <h2>Canchas Disponibles</h2>
      <div className="canchas-grid">
        {canchas.map(cancha => (
          <div key={cancha.id} className="cancha-card">
            <h3>{cancha.nombre}</h3>
            <p><strong>Ubicación:</strong> {cancha.ubicacion}</p>
            <p><strong>Tipo:</strong> {cancha.tipo}</p>
            <p><strong>Capacidad:</strong> {cancha.capacidad} personas</p>
            <p className={cancha.estado === 'disponible' ? 'estado-disponible' : 'estado-reservada'}>
              <strong>Estado:</strong> {cancha.estado}
            </p>
            
            {user && cancha.estado === 'disponible' && (
              <Link to="/reserva" className="btn btn-primary" style={{ marginTop: '10px' }}>
                Reservar
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
