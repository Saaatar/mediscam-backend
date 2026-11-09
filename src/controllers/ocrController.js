// Comentamos la importación real de Google Cloud por ahora para evitar cobros
// const vision = require('@google-cloud/vision');
// const client = new vision.ImageAnnotatorClient();

const processPrescription = async (req, res) => {
    try {
        // Validar que la petición incluya una imagen
        if (!req.file) {
            return res.status(400).json({ error: 'No se detectó ninguna imagen en la petición.' });
        }

        console.log("📸 Imagen recibida correctamente. Tamaño:", req.file.size, "bytes.");
        console.log("Simulando procesamiento de Google Cloud Vision API...");

        // Simulamos el tiempo de respuesta del servidor (1.5 segundos)
        setTimeout(() => {
            const simulatedText = "HOSPITAL MÉRIDA\n\nPaciente: Broca\nFecha: 08 de Noviembre de 2026\n\nRx:\n- Paracetamol 500mg\nTomar 1 tableta cada 8 horas en caso de dolor.\n\n- Loratadina 10mg\nTomar 1 tableta cada 24 horas por 5 días.\n\nFirma del Médico Responsable.";

            // Responder al cliente (Postman o tu futura app móvil)
            res.status(200).json({
                message: 'Lectura OCR exitosa (MODO SIMULADO)',
                text: simulatedText
            });
        }, 1500);

    } catch (error) {
        console.error('Error crítico en OCR:', error);
        res.status(500).json({ error: 'Ocurrió un error al procesar la receta médica.' });
    }
};

module.exports = {
    processPrescription
};