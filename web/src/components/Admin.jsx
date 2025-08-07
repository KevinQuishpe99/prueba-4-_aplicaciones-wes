import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Admin() {
  const [canchas, setCanchas] = useState([]);
  const [nuevaCancha, setNuevaCancha] = useState({ nombre: '', capacidad: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCanchas();
  }, []);

  const fetchCanchas = async () => {
    try {
      const response = await axios.get('/api/canchas');
      setCanchas(response.data);
    } catch (error) {
      console.error('Error al obtener canchas:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await axios.post('/api/canchas', nuevaCancha);
      setMessage('Cancha creada exitosamente!');
      setNuevaCancha({ nombre: '', capacidad: '' });
      fetchCanchas();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al crear la cancha');
    }
  };

  const handleDelete = async (canchaId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta cancha?')) {
      try {
        await axios.delete(`/api/canchas/${canchaId}`);
        setMessage('Cancha eliminada exitosamente!');
        fetchCanchas();
      } catch (error) {
        setMessage('Error al eliminar la cancha');
      }
    }
  };

  return (
    <div className="admin-container">
      <h2>Panel de Administración</h2>
      
      <div className="admin-section">
        <h3>Crear Nueva Cancha</h3>
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label>Nombre:</label>
            <input
              type="text"
              value={nuevaCancha.nombre}
              onChange={(e) => setNuevaCancha({ ...nuevaCancha, nombre: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Capacidad:</label>
            <input
              type="number"
              value={nuevaCancha.capacidad}
              onChange={(e) => setNuevaCancha({ ...nuevaCancha, capacidad: e.target.value })}
              required
            />
          </div>
          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
          <button type="submit">Crear Cancha</button>
        </form>
      </div>

      <div className="admin-section">
        <h3>Gestionar Canchas</h3>
        <div className="canchas-list">
          {canchas.map((cancha) => (
            <div key={cancha.id} className="cancha-item">
              <div className="cancha-info">
                <h4>{cancha.nombre}</h4>
                <p>Capacidad: {cancha.capacidad} personas</p>
                <p>Estado: {cancha.Estado?.estado}</p>
              </div>
              <button
                onClick={() => handleDelete(cancha.id)}
                className="delete-btn"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Admin;
