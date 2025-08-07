const Usuario = require('../models/Usuario');

class AuthController {
  // Login de usuario
  static async login(req, res) {
    try {
      const { correo, contrasena } = req.body;

      if (!correo || !contrasena) {
        return res.status(400).json({
          success: false,
          message: 'Correo y contraseña son requeridos'
        });
      }

      const usuario = await Usuario.findOne({
        where: { correo, contrasena }
      });

      if (usuario) {
        res.json({
          success: true,
          usuario: {
            id: usuario.id,
            correo: usuario.correo,
            rol: usuario.rol
          }
        });
      } else {
        res.status(401).json({
          success: false,
          message: 'Credenciales incorrectas'
        });
      }
    } catch (error) {
      console.error('Error en login:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }

  // Obtener todos los usuarios
  static async getUsuarios(req, res) {
    try {
      const usuarios = await Usuario.findAll({
        attributes: ['id', 'correo', 'rol']
      });
      res.json(usuarios);
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Crear nuevo usuario
  static async createUsuario(req, res) {
    try {
      const { correo, contrasena, rol = 'usuario' } = req.body;

      if (!correo || !contrasena) {
        return res.status(400).json({
          success: false,
          message: 'Correo y contraseña son requeridos'
        });
      }

      const nuevoUsuario = await Usuario.create({
        correo,
        contrasena,
        rol
      });

      res.status(201).json({
        success: true,
        usuario: {
          id: nuevoUsuario.id,
          correo: nuevoUsuario.correo,
          rol: nuevoUsuario.rol
        }
      });
    } catch (error) {
      console.error('Error al crear usuario:', error);
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }
}

module.exports = AuthController;
