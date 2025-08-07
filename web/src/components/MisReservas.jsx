import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MisReservas({ usuario }) {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReservas();
  }, []);

  const fetchReservas = async () => {
    try {
      const response = await axios.get(`/api/reservas/usuario/${usuario.id}`);
      setReservas(response.data);
    } catch (error) {
      console.error('Error al obtener reservas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async (reservaId) => {
    try {
      await axios.put(`/api/reservas/${reservaId}/cancelar`);
      fetchReservas(); // Recargar la lista
    } catch (error) {
      console.error('Error al cancelar reserva:', error);
    }
  };

  if (loading) {
    return <div className="loading">Cargando reservas...</div>;
  }

  return (
    <div className="mis-reservas">
      <h2>Mis Reservas</h2>
      
      {reservas.length === 0 ? (
        <p>No tienes reservas.</p>
      ) : (
        <div className="reservas-list">
          {reservas.map((reserva) => (
            <div key={reserva.id} className="reserva-card">
              <div className="reserva-info">
                <h3>Cancha: {reserva.Cancha?.nombre}</h3>
                <p>Fecha: {reserva.fecha}</p>
                <p>Hora: {reserva.hora_inicio} - {reserva.hora_fin}</p>
                <p>Estado: {reserva.Estado?.estado}</p>
              </div>
              {reserva.Estado?.estado === 'confirmada' && (
                <button
                  onClick={() => handleCancelar(reserva.id)}
                  className="cancel-btn"
                >
                  Cancelar
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MisReservas;
