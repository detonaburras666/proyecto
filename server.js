const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const { connect } = require('./conexion');
const authRoutes = require('./routes/auth');
const dataRoutes = require('./routes/data');

const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);

// Servir archivos estáticos (incluye tarea.html)
app.use(express.static(path.join(__dirname)));

// Mostrar la página de login en la raíz
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'tarea.html'));
});

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

(async () => {
  try {
    await connect();
    app.listen(PORT, () => console.log(`Servidor corriendo en ${BASE_URL}`));
  } catch (err) {
    console.error('Error iniciando servidor', err);
    process.exit(1);
  }
})();
