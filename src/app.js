const express = require('express')
const cookieParser = require('cookie-parser');

const adminRoutes = require('./modules/admin/admin.routes');
const authRoutes = require('./modules/auth/auth.routes');
const requestsRoutes = require('./modules/requests/requests.routes');

const app = express()

app.use(express.json())
app.use(cookieParser());

app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/requests', requestsRoutes);


app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

// Middleware de gestion globale des erreurs
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    if (err.errors) {
        return res.status(statusCode).json({
            message: 'Erreur de validation des données',
            errors: err.errors
        });
    }

    return res.status(statusCode).json({
        message: err.message || 'Erreur interne du serveur'
    });
});

module.exports = app