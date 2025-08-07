const express = require('express');
const router = express.Router();
const ReservaController = require('../controllers/reservaController');

// Obtener todas las reservas
router.get('/', ReservaController.getReservas);

// Obtener reservas de un usuario
router.get('/usuario/:usuarioId', ReservaController.getReservasByUsuario);

// Obtener reservas de una cancha
router.get('/cancha/:canchaId', ReservaController.getReservasByCancha);

// Crear nueva reserva
router.post('/', ReservaController.createReserva);

// Actualizar reserva
router.put('/:id', ReservaController.updateReserva);

// Cancelar reserva
router.put('/:id/cancelar', ReservaController.cancelReserva);

// Eliminar reserva
router.delete('/:id', ReservaController.deleteReserva);

module.exports = router; 