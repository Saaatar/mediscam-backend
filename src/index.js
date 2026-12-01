require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Inicializa Firebase (asegúrate de que las rutas en el config sean correctas)
require('./config/firebase');

const apiRoutes = require('./routes/api');

const app = express();
const port = process.env.PORT || 3000;

// Expo Go on native platforms may not send an Origin header. For Expo Web,
// allow the standard local dev origins and this PC's current LAN address.
const expoOrigins = new Set([
    'http://localhost:8081',
    'http://127.0.0.1:8081',
    'http://192.168.1.132:8081',
    'http://localhost:19006',
    'http://127.0.0.1:19006',
    'http://192.168.1.132:19006'
]);
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || expoOrigins.has(origin)) {
            return callback(null, true);
        }
        return callback(null, false);
    }
}));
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
