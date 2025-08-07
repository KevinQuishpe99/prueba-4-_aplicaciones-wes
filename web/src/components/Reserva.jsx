import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Reserva({ usuario }) {
  const [canchas, setCanchas] = useState([]);
  const [canchaSeleccionada, setCanchaSeleccionada] = useState('');
  const [fecha, setFecha] = useState('');
  const [horaInicio, setHoraInicio] = useState('');
  const [horaFin, setHoraFin] = useState('');
  const [reservasExistentes, setReservasExistentes] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCanchas();
  }, []);

  useEffect(() => {
    if (canchaSeleccionada && fecha) {
      fetchReservasExistentes();
    }
  }, [canchaSeleccionada, fecha]);

  const fetchCanchas = async () => {
    try {
      const response = await axios.get('/api/canchas');
      setCanchas(response.data);
    } catch (error) {
      console.error('Error al obtener canchas:', error);
    }
  };

  const fetchReservasExistentes = async () => {
    try {
      const response = await axios.get(`/api/reservas/cancha/${canchaSeleccionada}`);
      const reservasDelDia = response.data.filter(reserva => reserva.fecha === fecha);
      setReservasExistentes(reservasDelDia);
    } catch (error) {
      console.error('Error al obtener reservas existentes:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (horaInicio >= horaFin) {
      setMessage('La hora de fin debe ser mayor que la hora de inicio');
      return;
    }

    try {
      const response = await axios.post('/api/reservas', {
        usuario_id: usuario.id,
        cancha_id: parseInt(canchaSeleccionada),
        fecha,
        hora_inicio: horaInicio,
        hora_fin: horaFin
      });

      setMessage('Reserva creada exitosamente!');
      setCanchaSeleccionada('');
      setFecha('');
      setHoraInicio('');
      setHoraFin('');
      fetchReservasExistentes();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error al crear la reserva');
    }
  };

  return (
    <div className="reserva-container">
      <h2>Reservar Cancha</h2>
      
      <form onSubmit={handleSubmit} className="reserva-form">
        <div className="form-group">
          <label>Cancha:</label>
          <select
            value={canchaSeleccionada}
            onChange={(e) => setCanchaSeleccionada(e.target.value)}
            required
          >
            <option value="">Selecciona una cancha</option>
            {canchas.map((cancha) => (
              <option key={cancha.id} value={cancha.id}>
                {cancha.nombre}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Fecha:</label>
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>Hora de Inicio:</label>
          <input
            type="time"
            value={horaInicio}
            onChange={(e) => setHoraInicio(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Hora de Fin:</label>
          <input
            type="time"
            value={horaFin}
            onChange={(e) => setHoraFin(e.target.value)}
            required
          />
        </div>

        {message && (
          <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <button type="submit">Crear Reserva</button>
      </form>

      {reservasExistentes.length > 0 && (
        <div className="reservas-existentes">
          <h3>Reservas Existentes para {fecha}</h3>
          <div className="reservas-list">
            {reservasExistentes.map((reserva) => (
              <div key={reserva.id} className="reserva-item">
                <span>{reserva.hora_inicio} - {reserva.hora_fin}</span>
                <span>Usuario: {reserva.Usuario?.correo}</span>
                <span>Estado: {reserva.Estado?.estado}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Reserva;
