const { z } = require('zod');

const authValidator = {
    createPassword: z.object({
        code: z.string("Le code est requis").length(6, "Le code doit contenir 6 caractères"),
        password: z.string("Le mot de passe est requis").min(8, "8 caractères minimum requis")
    }),

    login: z.object({
        email: z.email("L'email est invalide ou requis"),
        password: z.string("Le mot de passe est requis").min(1, "Le mot de passe est requis")
    })
};

module.exports = authValidator;