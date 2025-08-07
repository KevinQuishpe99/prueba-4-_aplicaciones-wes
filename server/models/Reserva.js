const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config');
const Usuario = require('./Usuario');
const Cancha = require('./Cancha');
const Estado = require('./Estado');

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'id'
    }
  },
  cancha_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Cancha,
      key: 'id'
    }
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  hora_inicio: {
    type: DataTypes.TIME,
    allowNull: false
  },
  hora_fin: {
    type: DataTypes.TIME,
    allowNull: false
  },
  estado_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Estado,
      key: 'id'
    }
  }
}, {
  tableName: 'reservas',
  timestamps: false
});

// Definir asociaciones sin alias
Reserva.belongsTo(Usuario, { foreignKey: 'usuario_id' });
Reserva.belongsTo(Cancha, { foreignKey: 'cancha_id' });
Reserva.belongsTo(Estado, { foreignKey: 'estado_id' });

module.exports = Reserva;
