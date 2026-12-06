const { ImageAnnotatorClient } = require('@google-cloud/vision');

const visionClient = new ImageAnnotatorClient();

const processPrescription = async (req, res) => {
    if (!req.file || !Buffer.isBuffer(req.file.buffer) || req.file.buffer.length === 0) {
        return res.status(400).json({ error: 'No se detectó ninguna imagen en la petición.' });
    }

    console.log('Imagen recibida para OCR. Tamaño:', req.file.size, 'bytes.');

    try {
        const [result] = await visionClient.documentTextDetection({
            image: { content: req.file.buffer }
        });
        const text = result.fullTextAnnotation?.text?.trim() || '';

        console.log('OCR completado. Caracteres reconocidos:', text.length);
        return res.status(200).json({ text });
    } catch (error) {
        console.error('Error crítico en OCR:', error);
        return res.status(500).json({ error: 'Ocurrió un error al procesar la receta médica.' });
    }
};

module.exports = {
    processPrescription
};
