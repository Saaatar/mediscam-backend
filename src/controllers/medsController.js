const { db } = require('../config/firebase');

function medicationCollection(uid) {
    return db.collection('users').doc(uid).collection('medications');
}

function normalizeMedication(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) return null;

    const id = typeof input.id === 'string' ? input.id.trim() : '';
    const name = typeof input.name === 'string' ? input.name.trim() : '';
    if (!id || id.includes('/') || !name || !Array.isArray(input.times)) return null;

    const times = input.times.filter((time) => typeof time === 'string' && /^\d{2}:\d{2}$/.test(time));
    if (times.length === 0) return null;

    const durationDays = input.durationDays === null
        ? null
        : Number.isInteger(input.durationDays) && input.durationDays > 0
            ? input.durationDays
            : null;

    return {
        id,
        name,
        dosage: typeof input.dosage === 'string' ? input.dosage : '',
        frequency: 'daily',
        times,
        startDate: typeof input.startDate === 'string' ? input.startDate : new Date().toISOString().slice(0, 10),
        durationDays,
        ...(typeof input.notes === 'string' ? { notes: input.notes } : {}),
        active: typeof input.active === 'boolean' ? input.active : true,
        updatedAt: Number.isFinite(input.updatedAt) ? input.updatedAt : Date.now(),
        synced: true
    };
}

const listMedications = async (req, res) => {
    if (!db) return res.status(503).json({ error: 'Firestore no está configurado.' });

    try {
        const snapshot = await medicationCollection(req.firebaseUser.uid).get();
        const medications = snapshot.docs.map((document) => ({
            ...document.data(),
            id: document.id,
            synced: true
        }));
        return res.status(200).json({ medications });
    } catch (error) {
        console.error('Error al consultar medicamentos:', error);
        return res.status(500).json({ error: 'No se pudieron consultar los medicamentos.' });
    }
};

const saveMedication = async (req, res) => {
    if (!db) return res.status(503).json({ error: 'Firestore no está configurado.' });

    const medication = normalizeMedication(req.body?.medication ?? req.body);
    if (!medication) {
        return res.status(400).json({ error: 'El medicamento enviado no es válido.' });
    }

    try {
        const document = medicationCollection(req.firebaseUser.uid).doc(medication.id);
        let savedMedication = medication;
        await db.runTransaction(async (transaction) => {
            const existing = await transaction.get(document);
            const existingMedication = existing.exists ? existing.data() : null;
            if (existingMedication && existingMedication.updatedAt > medication.updatedAt) {
                savedMedication = {
                    ...existingMedication,
                    id: document.id,
                    synced: true
                };
                return;
            }
            transaction.set(document, medication, { merge: true });
        });
        return res.status(200).json({ medication: savedMedication });
    } catch (error) {
        console.error('Error al guardar medicamento:', error);
        return res.status(500).json({ error: 'No se pudo guardar el medicamento.' });
    }
};

const deleteMedication = async (req, res) => {
    if (!db) return res.status(503).json({ error: 'Firestore no está configurado.' });

    const id = req.params.id;
    if (!id || id.includes('/')) {
        return res.status(400).json({ error: 'El identificador del medicamento no es válido.' });
    }

    try {
        await medicationCollection(req.firebaseUser.uid).doc(id).delete();
        return res.status(204).end();
    } catch (error) {
        console.error('Error al eliminar medicamento:', error);
        return res.status(500).json({ error: 'No se pudo eliminar el medicamento.' });
    }
};

module.exports = {
    listMedications,
    saveMedication,
    deleteMedication
};
