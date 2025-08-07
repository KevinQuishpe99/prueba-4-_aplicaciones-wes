require('dotenv').config();
const { Sequelize } = require('sequelize');

// Configuración de PostgreSQL
const username = process.env.DB_USERNAME || 'postgres';
const password = process.env.DB_PASSWORD || 'postgres';
const bdd_name = process.env.DB_NAME || 'prueba_kevin';
const hostName = process.env.DB_HOST || 'localhost';
const port = process.env.DB_PORT || 5432;

// Conectar a PostgreSQL
const sequelize = new Sequelize(bdd_name, username, password, {
  host: hostName,
  port: port,
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

// Probar la conexión
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a PostgreSQL con Sequelize');
    console.log(`📊 Base de datos: ${bdd_name}`);
    console.log(`🌐 Host: ${hostName}:${port}`);
  } catch (error) {
    console.error('❌ Error en la conexión a PostgreSQL:', error);
  }
};

testConnection();

module.exports = sequelize;