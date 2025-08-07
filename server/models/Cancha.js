const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize.config');
const Estado = require('./Estado');

const Cancha = sequelize.define('Cancha', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  capacidad: {
    type: DataTypes.INTEGER,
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
  tableName: 'canchas',
  timestamps: false
});

// Definir asociaciones sin alias
Cancha.belongsTo(Estado, { foreignKey: 'estado_id' });

module.exports = Cancha;
