const adminControllerFactory = (adminService) => {
    return {
        async createAgent(req, res, next) {
            try {
                const { email } = req.body;

                await adminService.createAgent(email);

                return res.status(201).json({
                    success: true,
                    message: "Agent créé et email d\'activation envoyé"
                });
            } catch (error) {
                next(error);
            }
        }
    };
};

module.exports = adminControllerFactory;