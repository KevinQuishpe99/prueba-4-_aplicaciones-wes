import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MisReservas({ user }) {
  const [reservas, setReservas] = useState([]);
  const [canchas, setCanchas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservas();
    fetchCanchas();
  }, []);

  const fetchReservas = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/reservas/usuario/${user.id}`);
      setReservas(response.data);
    } catch (error) {
      console.error('Error al cargar reservas:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCanchas = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/canchas');
      setCanchas(response.data);
    } catch (error) {
      console.error('Error al cargar canchas:', error);
    }
  };

  const cancelarReserva = async (reservaId) => {
    if (window.confirm('¿Estás seguro de que quieres cancelar esta reserva?')) {
      try {
        await axios.put(`http://localhost:3001/api/reservas/${reservaId}/cancelar`);
        setMessage('Reserva cancelada exitosamente');
        fetchReservas(); // Recargar reservas
      } catch (error) {
        console.error('Error al cancelar reserva:', error);
      }
    }
  };

  const getCanchaNombre = (canchaId) => {
    const cancha = canchas.find(c => c.id === canchaId);
    return cancha ? cancha.nombre : 'Cancha no encontrada';
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case 'confirmada':
        return 'estado-disponible';
      case 'cancelada':
        return 'estado-reservada';
      default:
        return '';
    }
  };

  if (loading) {
    return <div>Cargando reservas...</div>;
  }

  return (
    <div>
      <h1>Mis Reservas</h1>
      
      {reservas.length === 0 ? (
        <div className="card">
          <p>No tienes reservas registradas.</p>
        </div>
      ) : (
        <div className="reservas-list">
          {reservas.map(reserva => (
            <div key={reserva.id} className="reserva-item">
              <div className="reserva-info">
                <h3>{getCanchaNombre(reserva.cancha_id)}</h3>
                <p><strong>Fecha:</strong> {reserva.fecha}</p>
                <p><strong>Horario:</strong> {reserva.hora_inicio} - {reserva.hora_fin}</p>
                <p className={getEstadoColor(reserva.estado)}>
                  <strong>Estado:</strong> {reserva.estado}
                </p>
              </div>
              
              <div className="reserva-actions">
                {reserva.estado === 'confirmada' && (
                  <button 
                    onClick={() => cancelarReserva(reserva.id)}
                    className="btn btn-danger"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MisReservas;
