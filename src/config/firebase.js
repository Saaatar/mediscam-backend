const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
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
const auth = app ? getAuth(app) : null;

module.exports = { app, db, auth };
