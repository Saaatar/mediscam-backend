const express = require('express');
const router = express.Router();
const multer = require('multer');
const ocrController = require('../controllers/ocrController');

// Configuramos multer para guardar la imagen temporalmente en la memoria RAM
const upload = multer({ storage: multer.memoryStorage() });

// Creamos la ruta POST. El nombre del campo que enviaremos será 'image'
router.post('/ocr/process', upload.single('image'), ocrController.processPrescription);

module.exports = router;