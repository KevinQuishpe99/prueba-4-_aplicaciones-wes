const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');

// Login
router.post('/login', AuthController.login);

// Obtener todos los usuarios (solo admin)
router.get('/usuarios', AuthController.getUsuarios);

// Crear nuevo usuario
router.post('/usuarios', AuthController.createUsuario);

module.exports = router; 