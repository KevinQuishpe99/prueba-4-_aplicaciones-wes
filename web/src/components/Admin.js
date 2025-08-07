import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Admin() {
  const [canchas, setCanchas] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    ubicacion: '',
    tipo: '',
    capacidad: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:3001/api/canchas', formData);
      
      if (response.status === 201) {
        setMessage('Cancha creada exitosamente!');
        setFormData({
          nombre: '',
          ubicacion: '',
          tipo: '',
          capacidad: ''
        });
        fetchCanchas(); // Recargar canchas
      }
    } catch (error) {
      if (error.response) {
        setMessage(`Error: ${error.response.data.message}`);
      } else {
        setMessage('Error al crear la cancha');
      }
    } finally {
      setLoading(false);
    }
  };

  const eliminarCancha = async (canchaId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta cancha?')) {
      try {
        await axios.delete(`http://localhost:3001/api/canchas/${canchaId}`);
        setMessage('Cancha eliminada exitosamente');
        fetchCanchas(); // Recargar canchas
      } catch (error) {
        console.error('Error al eliminar cancha:', error);
        setMessage('Error al eliminar la cancha');
      }
    }
  };

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <h1>Panel de Administración</h1>
      
      {message && (
        <div className={message.includes('Error') ? 'error-message' : 'success-message'}>
          {message}
        </div>
      )}

      <div className="card">
        <h2>Agregar Nueva Cancha</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre de la Cancha:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="ubicacion">Ubicación:</label>
            <input
              type="text"
              id="ubicacion"
              name="ubicacion"
              value={formData.ubicacion}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="tipo">Tipo de Cancha:</label>
            <select
              id="tipo"
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona el tipo</option>
              <option value="fútbol">Fútbol</option>
              <option value="básquet">Básquet</option>
              <option value="futsal">Futsal</option>
              <option value="ecuavóley">Ecuavóley</option>
              <option value="tenis">Tenis</option>
              <option value="vóley">Vóley</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="capacidad">Capacidad (personas):</label>
            <input
              type="number"
              id="capacidad"
              name="capacidad"
              value={formData.capacidad}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creando...' : 'Crear Cancha'}
          </button>
        </form>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h2>Gestionar Canchas Existentes</h2>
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
              
              <div style={{ marginTop: '10px' }}>
                <button 
                  onClick={() => eliminarCancha(cancha.id)}
                  className="btn btn-danger"
                  style={{ marginRight: '10px' }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Admin;
