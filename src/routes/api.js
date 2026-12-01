const express = require('express');
const router = express.Router();
const multer = require('multer');
const ocrController = require('../controllers/ocrController');
const medsController = require('../controllers/medsController');
const requireFirebaseAuth = require('../middleware/requireFirebaseAuth');

// Configuramos multer para guardar la imagen temporalmente en la memoria RAM
const upload = multer({ storage: multer.memoryStorage() });

// Creamos la ruta POST. El nombre del campo que enviaremos será 'image'
router.post('/ocr/process', upload.single('image'), ocrController.processPrescription);

router.get('/meds', requireFirebaseAuth, medsController.listMedications);
router.post('/meds', requireFirebaseAuth, medsController.saveMedication);
router.delete('/meds/:id', requireFirebaseAuth, medsController.deleteMedication);

module.exports = router;
