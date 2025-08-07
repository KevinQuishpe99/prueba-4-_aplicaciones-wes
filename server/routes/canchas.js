const express = require('express');
const router = express.Router();
const CanchaController = require('../controllers/canchaController');

// Obtener todas las canchas
router.get('/', CanchaController.getCanchas);

// Obtener una cancha por ID
router.get('/:id', CanchaController.getCanchaById);

// Crear nueva cancha (solo admin)
router.post('/', CanchaController.createCancha);

// Actualizar cancha
router.put('/:id', CanchaController.updateCancha);

// Eliminar cancha
router.delete('/:id', CanchaController.deleteCancha);

module.exports = router; 