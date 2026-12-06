const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 jours
};

const authControllerFactory = (authService) => {
    return {
        async createPassword(req, res, next) {
            try {
                const { code, password } = req.body;

                await authService.createPassword(code, password);

                return res.status(200).json({
                    success: true,
                    message: 'Mot de passe créé avec succès'
                });
            } catch (error) {
                if (
                    error.message === 'Code de vérification invalide' ||
                    error.message === 'Ce code a déjà été utilisé' ||
                    error.message === 'Ce code a expiré'
                ) {
                    return res.status(400).json({ message: error.message });
                }
                next(error);
            }
        },

        async login(req, res, next) {
            try {
                const { email, password } = req.body;

                const { user, accessToken, refreshToken } = await authService.login(email, password);

                res.cookie('refreshToken', refreshToken, COOKIE_OPTIONS);

                return res.status(200).json({
                    user,
                    accessToken
                });
            } catch (error) {
                if (error.message === 'Email ou mot de passe incorrect') {
                    return res.status(401).json({ message: error.message });
                }
                if (error.message === 'Votre compte a été suspendu') {
                    return res.status(403).json({ message: error.message });
                }
                next(error);
            }
        },

        async refresh(req, res, next) {
            try {
                const refreshToken = req.cookies?.refreshToken;

                const { accessToken, refreshToken: newRefreshToken } = await authService.refresh(refreshToken);

                res.cookie('refreshToken', newRefreshToken, COOKIE_OPTIONS);

                return res.status(200).json({
                    accessToken
                });
            } catch (error) {
                if (
                    error.message === 'Refresh token manquant' ||
                    error.message === 'Refresh token invalide ou expiré' ||
                    error.message === 'Utilisateur introuvable ou suspendu'
                ) {
                    return res.status(401).json({ message: error.message });
                }
                next(error);
            }
        },

        async logout(req, res, next) {
            try {
                res.clearCookie('refreshToken', {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === 'production',
                    sameSite: 'strict'
                });

                return res.status(200).json({
                    success: true,
                    message: 'Déconnexion réussie'
                });
            } catch (error) {
                next(error);
            }
        }
    };
};

module.exports = authControllerFactory;