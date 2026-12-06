require('dotenv').config();
const checkConnDB = require('./db/check-db-conn.js');
const createAdmin = require('./db/seed/addAdmin.js');
const app = require('./app.js');

const PORT = process.env.APP_PORT || 3000;

const startServer = async () => {
    try {
        await checkConnDB();
        await createAdmin();

        app.listen(PORT, () => {
            console.info(`Server starts on port ${PORT}....`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();