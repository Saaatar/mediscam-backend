const express = require('express');
const router = express.Router();
const { processPrescription } = require('../controllers/ocrController');

// Rutas de OCR
router.post('/ocr/process', processPrescription);

// Rutas de Usuarios (Placeholders para la siguiente fase)
router.post('/auth/register', (req, res) => res.send('Endpoint de registro (Próximamente)'));
router.get('/medications', (req, res) => res.send('Lista de medicamentos activos (Próximamente)'));

module.exports = router;