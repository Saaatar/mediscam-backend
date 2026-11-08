require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Inicializa Firebase (asegúrate de que las rutas en el config sean correctas)
require('./config/firebase');

const apiRoutes = require('./routes/api');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
// Aumentar el límite es necesario para recibir imágenes en base64 desde el móvil
app.use(express.json({ limit: '10mb' }));

// Montar las rutas principales bajo el prefijo /api
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
    res.send('Servidor MedisCam v1.0 (MVP) en funcionamiento.');
});

app.listen(port, () => {
    console.log(`Servidor MedisCam escuchando en el puerto ${port}`);
});