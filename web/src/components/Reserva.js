import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Reserva({ user }) {
  const [canchas, setCanchas] = useState([]);
  const [reservasExistentes, setReservasExistentes] = useState([]);
  const [formData, setFormData] = useState({
    cancha_id: '',
    fecha: '',
    hora_inicio: '',
    hora_fin: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCanchas();
  }, []);

  // Efecto para cargar reservas existentes cuando cambian cancha y fecha
  useEffect(() => {
    if (formData.cancha_id && formData.fecha) {
      fetchReservasExistentes(formData.cancha_id, formData.fecha);
    } else {
      setReservasExistentes([]);
    }
  }, [formData.cancha_id, formData.fecha]);

  const fetchCanchas = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/canchas');
      const canchasDisponibles = response.data.filter(cancha => cancha.estado === 'disponible');
      setCanchas(canchasDisponibles);
    } catch (error) {
      console.error('Error al cargar canchas:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const fetchReservasExistentes = async (canchaId, fecha) => {
    if (!canchaId || !fecha) return;
    
    try {
      const response = await axios.get(`http://localhost:3001/api/reservas/cancha/${canchaId}`);
      const reservasDelDia = response.data.filter(r => r.fecha === fecha && r.estado !== 'cancelada');
      setReservasExistentes(reservasDelDia);
    } catch (error) {
      console.error('Error al cargar reservas existentes:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Validación del frontend
    if (formData.hora_inicio >= formData.hora_fin) {
      setMessage('Error: La hora de fin debe ser mayor que la hora de inicio');
      setLoading(false);
      return;
    }

    try {
      const reservaData = {
        ...formData,
        usuario_id: user.id
      };

      const response = await axios.post('http://localhost:3001/api/reservas', reservaData);
      
      if (response.status === 201) {
        setMessage('Reserva creada exitosamente!');
        setFormData({
          cancha_id: '',
          fecha: '',
          hora_inicio: '',
          hora_fin: ''
        });
        // Recargar canchas para actualizar estados
        fetchCanchas();
      }
    } catch (error) {
      if (error.response) {
        setMessage(`Error: ${error.response.data.message}`);
      } else {
        setMessage('Error al crear la reserva');
      }
    } finally {
      setLoading(false);
    }
  };

  // Generar opciones de hora
  const generarHoras = () => {
    const horas = [];
    for (let i = 8; i <= 22; i++) {
      const hora = i.toString().padStart(2, '0') + ':00';
      horas.push(hora);
    }
    return horas;
  };

  const horas = generarHoras();

  return (
    <div>
      <h1>Reservar Cancha</h1>
      
      {message && (
        <div className={message.includes('Error') ? 'error-message' : 'success-message'}>
          {message}
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cancha_id">Seleccionar Cancha:</label>
            <select
              id="cancha_id"
              name="cancha_id"
              value={formData.cancha_id}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona una cancha</option>
              {canchas.map(cancha => (
                <option key={cancha.id} value={cancha.id}>
                  {cancha.nombre} - {cancha.ubicacion} ({cancha.tipo})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="fecha">Fecha:</label>
            <input
              type="date"
              id="fecha"
              name="fecha"
              value={formData.fecha}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="hora_inicio">Hora de Inicio:</label>
            <select
              id="hora_inicio"
              name="hora_inicio"
              value={formData.hora_inicio}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona hora de inicio</option>
              {horas.map(hora => (
                <option key={hora} value={hora}>{hora}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="hora_fin">Hora de Fin:</label>
            <select
              id="hora_fin"
              name="hora_fin"
              value={formData.hora_fin}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona hora de fin</option>
              {horas.map(hora => (
                <option key={hora} value={hora}>{hora}</option>
              ))}
            </select>
          </div>

                     <button 
             type="submit" 
             className="btn btn-primary"
             disabled={loading}
           >
             {loading ? 'Creando Reserva...' : 'Crear Reserva'}
           </button>
         </form>
       </div>

       {/* Mostrar reservas existentes para la cancha y fecha seleccionada */}
       {formData.cancha_id && formData.fecha && reservasExistentes.length > 0 && (
         <div className="card" style={{ marginTop: '20px' }}>
           <h3>Reservas Existentes para esta fecha:</h3>
           <div style={{ backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '5px' }}>
             {reservasExistentes.map(reserva => (
               <div key={reserva.id} style={{ 
                 border: '1px solid #dee2e6', 
                 padding: '10px', 
                 margin: '5px 0', 
                 borderRadius: '3px',
                 backgroundColor: 'white'
               }}>
                 <strong>Horario:</strong> {reserva.hora_inicio} - {reserva.hora_fin}
                 <br />
                 <strong>Estado:</strong> {reserva.estado}
               </div>
             ))}
           </div>
         </div>
       )}
     </div>
   );
 }

export default Reserva;
