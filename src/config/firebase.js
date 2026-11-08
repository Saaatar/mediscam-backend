const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

const serviceAccount = process.env.FIREBASE_CREDENTIALS
    ? require('../../' + process.env.FIREBASE_CREDENTIALS.replace('./', ''))
    : null;

let app;
if (serviceAccount) {
    app = initializeApp({
        credential: cert(serviceAccount)
    });
    console.log('Firebase Admin inicializado correctamente.');
} else {
    console.warn('Advertencia: Credenciales de Firebase no encontradas.');
}

const db = app ? getFirestore() : null;

module.exports = { app, db };