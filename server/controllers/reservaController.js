const Reserva = require('../models/Reserva');
const Cancha = require('../models/Cancha');
const Usuario = require('../models/Usuario');
const Estado = require('../models/Estado');
const { Op } = require('sequelize');

class ReservaController {
  // Obtener todas las reservas
  static async getReservas(req, res) {
    try {
      const reservas = await Reserva.findAll({
        include: [
          {
            model: Usuario,
            attributes: ['correo']
          },
          {
            model: Cancha,
            attributes: ['nombre']
          },
          {
            model: Estado,
            attributes: ['estado']
          }
        ],
        order: [['fecha', 'DESC'], ['hora_inicio', 'DESC']]
      });
      res.json(reservas);
    } catch (error) {
      console.error('Error al obtener reservas:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Obtener reservas de un usuario
  static async getReservasByUsuario(req, res) {
    try {
      const reservas = await Reserva.findAll({
        where: { usuario_id: req.params.usuarioId },
        include: [
          {
            model: Cancha,
            attributes: ['nombre']
          },
          {
            model: Estado,
            attributes: ['estado']
          }
        ],
        order: [['fecha', 'DESC'], ['hora_inicio', 'DESC']]
      });
      res.json(reservas);
    } catch (error) {
      console.error('Error al obtener reservas del usuario:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Obtener reservas de una cancha
  static async getReservasByCancha(req, res) {
    try {
      const reservas = await Reserva.findAll({
        where: { cancha_id: req.params.canchaId },
        include: [
          {
            model: Usuario,
            attributes: ['correo']
          },
          {
            model: Estado,
            attributes: ['estado']
          }
        ],
        order: [['fecha', 'ASC'], ['hora_inicio', 'ASC']]
      });
      res.json(reservas);
    } catch (error) {
      console.error('Error al obtener reservas de la cancha:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Crear nueva reserva
  static async createReserva(req, res) {
    try {
      const { usuario_id, cancha_id, fecha, hora_inicio, hora_fin } = req.body;

      if (!usuario_id || !cancha_id || !fecha || !hora_inicio || !hora_fin) {
        return res.status(400).json({
          message: 'Todos los campos son requeridos'
        });
      }

      // Validar que la hora de fin sea mayor que la hora de inicio
      if (hora_inicio >= hora_fin) {
        return res.status(400).json({
          message: 'La hora de fin debe ser mayor que la hora de inicio'
        });
      }

      // Verificar que la cancha existe
      const cancha = await Cancha.findByPk(cancha_id);
      if (!cancha) {
        return res.status(404).json({ message: 'Cancha no encontrada' });
      }

      // Verificar conflictos de horario
      const conflictos = await Reserva.findAll({
        where: {
          cancha_id: cancha_id,
          fecha: fecha,
          estado_id: { [Op.notIn]: [3, 5] },
          [Op.or]: [
            {
              hora_inicio: { [Op.lte]: hora_inicio },
              hora_fin: { [Op.gt]: hora_inicio }
            },
            {
              hora_inicio: { [Op.lt]: hora_fin },
              hora_fin: { [Op.gte]: hora_fin }
            },
            {
              hora_inicio: { [Op.gte]: hora_inicio },
              hora_fin: { [Op.lte]: hora_fin }
            }
          ]
        }
      });

      if (conflictos.length > 0) {
        const conflicto = conflictos[0];
        return res.status(400).json({
          message: `Ya existe una reserva en ese horario. La cancha está reservada de ${conflicto.hora_inicio} a ${conflicto.hora_fin}`
        });
      }

      // Crear la reserva
      const nuevaReserva = await Reserva.create({
        usuario_id,
        cancha_id,
        fecha,
        hora_inicio,
        hora_fin,
        estado_id: 2
      });

      res.status(201).json(nuevaReserva);
    } catch (error) {
      console.error('Error al crear reserva:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Actualizar reserva
  static async updateReserva(req, res) {
    try {
      const reserva = await Reserva.findByPk(req.params.id);
      
      if (!reserva) {
        return res.status(404).json({ message: 'Reserva no encontrada' });
      }

      const reservaActualizada = await reserva.update(req.body);
      res.json(reservaActualizada);
    } catch (error) {
      console.error('Error al actualizar reserva:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Cancelar reserva
  static async cancelReserva(req, res) {
    try {
      const reserva = await Reserva.findByPk(req.params.id);
      
      if (!reserva) {
        return res.status(404).json({ message: 'Reserva no encontrada' });
      }

      const reservaCancelada = await reserva.update({ estado_id: 3 });
      res.json(reservaCancelada);
    } catch (error) {
      console.error('Error al cancelar reserva:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Eliminar reserva
  static async deleteReserva(req, res) {
    try {
      const reserva = await Reserva.findByPk(req.params.id);
      
      if (!reserva) {
        return res.status(404).json({ message: 'Reserva no encontrada' });
      }

      await reserva.destroy();
      res.json({ message: 'Reserva eliminada' });
    } catch (error) {
      console.error('Error al eliminar reserva:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }
}

module.exports = ReservaController;
