const { createWorker } = require('tesseract.js');

let workerPromise;
let recognitionQueue = Promise.resolve();

function getOcrWorker() {
    if (!workerPromise) {
        workerPromise = createWorker('spa').catch((error) => {
            workerPromise = undefined;
            throw error;
        });
    }
    return workerPromise;
}

function recognizeInOrder(worker, imageBuffer) {
    const job = recognitionQueue.then(() => worker.recognize(imageBuffer));
    recognitionQueue = job.then(() => undefined, () => undefined);
    return job;
}

const processPrescription = async (req, res) => {
    if (!req.file || !Buffer.isBuffer(req.file.buffer) || req.file.buffer.length === 0) {
        return res.status(400).json({ error: 'No se detectó ninguna imagen en la petición.' });
    }

    console.log('Imagen recibida para OCR. Tamaño:', req.file.size, 'bytes.');

    try {
        const worker = await getOcrWorker();
        let result;

        try {
            result = await recognizeInOrder(worker, req.file.buffer);
        } catch (error) {
            console.warn('Tesseract no pudo leer texto de la imagen:', error.message);
            return res.status(422).json({ text: '' });
        }

        const text = typeof result?.data?.text === 'string' ? result.data.text.trim() : '';
        if (!/[A-Za-z0-9ÁÉÍÓÚÜÑáéíóúüñ]/.test(text)) {
            console.warn('No se encontró texto legible en la imagen.');
            return res.status(422).json({ text: '' });
        }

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
