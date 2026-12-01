const { auth } = require('../config/firebase');

async function requireFirebaseAuth(req, res, next) {
    if (!auth) {
        return res.status(503).json({ error: 'Firebase Admin no está configurado.' });
    }

    const authorization = req.get('authorization') || '';
    const match = /^Bearer\s+(\S+)$/i.exec(authorization);
    if (!match) {
        return res.status(401).json({ error: 'Se requiere un token de Firebase.' });
    }

    try {
        req.firebaseUser = await auth.verifyIdToken(match[1]);
        return next();
    } catch (error) {
        return res.status(401).json({ error: 'El token de Firebase no es válido o expiró.' });
    }
}

module.exports = requireFirebaseAuth;
