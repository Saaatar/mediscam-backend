const vision = require('@google-cloud/vision');

// Instancia el cliente de Cloud Vision
const client = new vision.ImageAnnotatorClient();

const processPrescription = async (req, res) => {
    try {
        // Se espera que la app móvil envíe la imagen en base64
        const { imageBase64 } = req.body;

        if (!imageBase64) {
            return res.status(400).json({ error: 'No se proporcionó ninguna imagen.' });
        }

        // Configurar la solicitud para Google Cloud Vision
        const request = {
            image: { content: imageBase64 },
            features: [{ type: 'DOCUMENT_TEXT_DETECTION' }],
        };

        const [result] = await client.annotateImage(request);
        const fullTextAnnotation = result.fullTextAnnotation;

        if (!fullTextAnnotation) {
            return res.status(404).json({ message: 'No se detectó texto en la receta.' });
        }

        // Aquí iría la lógica adicional para estructurar los datos (nombre, dosis, etc.)
        // Por ahora, devolvemos el texto crudo para validar la integración
        res.status(200).json({
            success: true,
            text: fullTextAnnotation.text,
            raw_data: fullTextAnnotation
        });

    } catch (error) {
        console.error('Error procesando OCR:', error);
        res.status(500).json({ error: 'Error interno procesando la receta médica.' });
    }
};

module.exports = { processPrescription };