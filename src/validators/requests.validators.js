const { z } = require('zod');

const requestValidator = {
    createRequest: z.object({
        npi: z.string("Le NPI est requis").regex(/^\d{10}$/, "Le NPI doit contenir exactement 10 chiffres"),
        type: z.enum(['AN', 'CJ', 'CR'], {
            error: "Le type doit être AN, CJ ou CR"
        }),
        number: z.coerce.number("Le nombre est requis")
            .int("Le nombre doit être un entier")
            .min(1, "Le nombre minimum est 1")
            .max(5, "Le nombre maximum est 5")
    }),

    updateStatus: z.object({
        status: z.enum(['validated', 'rejected'], {
            error: "Le statut doit être 'validated' ou 'rejected'"
        }),
        reason: z.string().trim().min(3, "La raison doit contenir au moins 3 caractères").optional()
    }).refine((data) => {
        if (data.status === 'rejected') {
            return Boolean(data.reason && data.reason.trim().length > 0);
        }
        return true;
    }, {
        message: "Une raison est obligatoire lorsque la demande est rejetée",
        path: ['reason']
    })
};

module.exports = requestValidator;