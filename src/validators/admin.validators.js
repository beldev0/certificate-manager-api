const { z } = require('zod');

const adminValidator = {
    createAgent: z.object({
        email: z.email("L'email est invalide ou requis")
    })
};

module.exports = adminValidator;