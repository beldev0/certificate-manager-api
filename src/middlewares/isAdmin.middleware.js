const { verifyAccessToken } = require('./../lib/jwt.js'); // À adapter selon ton chemin

const isAdmin = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Token manquant ou format invalide' });
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyAccessToken(token);

        if (decoded.user_role !== 'admin') {
            return res.status(403).json({ message: 'Accès refusé : droits administrateur requis' });
        }

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
};

module.exports = isAdmin;