require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/sequelize.config');

// Importar rutas
const authRoutes = require('./routes/auth');
const canchasRoutes = require('./routes/canchas');
const reservasRoutes = require('./routes/reservas');

// Importar modelos para que Sequelize los sincronice
require('./models/Usuario');
require('./models/Cancha');
require('./models/Reserva');
require('./models/Estado');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors());

// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/canchas', canchasRoutes);
app.use('/api/reservas', reservasRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'Servidor de reservas funcionando con Sequelize!' });
});

// Sincronizar base de datos y iniciar servidor
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 Base de datos sincronizada con Sequelize`);
    console.log(`🌍 Modo: ${process.env.NODE_ENV || 'development'}`);
  });
}); 