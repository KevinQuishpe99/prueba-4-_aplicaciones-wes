const Cancha = require('../models/Cancha');
const Estado = require('../models/Estado');

class CanchaController {
  // Obtener todas las canchas
  static async getCanchas(req, res) {
    try {
      const canchas = await Cancha.findAll({
        include: [{
          model: Estado,
          attributes: ['estado']
        }],
        attributes: ['id', 'nombre', 'capacidad']
      });
      res.json(canchas);
    } catch (error) {
      console.error('Error al obtener canchas:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Obtener una cancha por ID
  static async getCanchaById(req, res) {
    try {
      const cancha = await Cancha.findByPk(req.params.id, {
        include: [{
          model: Estado,
          attributes: ['estado']
        }],
        attributes: ['id', 'nombre', 'capacidad']
      });
      
      if (cancha) {
        res.json(cancha);
      } else {
        res.status(404).json({ message: 'Cancha no encontrada' });
      }
    } catch (error) {
      console.error('Error al obtener cancha:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Crear nueva cancha
  static async createCancha(req, res) {
    try {
      const { nombre, capacidad } = req.body;

      if (!nombre || !capacidad) {
        return res.status(400).json({
          message: 'Todos los campos son requeridos'
        });
      }

      const nuevaCancha = await Cancha.create({ 
        nombre, 
        capacidad,
        estado_id: 1
      });
      
      res.status(201).json(nuevaCancha);
    } catch (error) {
      console.error('Error al crear cancha:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Actualizar cancha
  static async updateCancha(req, res) {
    try {
      const cancha = await Cancha.findByPk(req.params.id);
      
      if (!cancha) {
        return res.status(404).json({ message: 'Cancha no encontrada' });
      }

      const canchaActualizada = await cancha.update(req.body);
      res.json(canchaActualizada);
    } catch (error) {
      console.error('Error al actualizar cancha:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }

  // Eliminar cancha
  static async deleteCancha(req, res) {
    try {
      const cancha = await Cancha.findByPk(req.params.id);
      
      if (!cancha) {
        return res.status(404).json({ message: 'Cancha no encontrada' });
      }

      await cancha.destroy();
      res.json({ message: 'Cancha eliminada' });
    } catch (error) {
      console.error('Error al eliminar cancha:', error);
      res.status(500).json({ message: 'Error interno del servidor' });
    }
  }
}

module.exports = CanchaController;
