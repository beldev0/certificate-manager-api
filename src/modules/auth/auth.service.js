const bcrypt = require('bcryptjs');
const { generateAccessToken,
    generateRefreshToken,
    generateTokens,
    verifyAccessToken,
    verifyRefreshToken } = require('./../../lib/jwt.js')

const authServiceFactory = (userRepo, verificationTokenRepo) => {
    return {
        async createPassword(code, password) {
            const verificationLine = await verificationTokenRepo.getVerificationLine(code);

            if (!verificationLine) {
                throw new Error('Code de vérification invalide');
            }

            if (verificationLine.is_used) {
                throw new Error('Ce code a déjà été utilisé');
            }

            if (new Date(verificationLine.expired_at) <= new Date()) {
                throw new Error('Ce code a expiré');
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            await userRepo.createPassword({
                user_id: verificationLine.user_id,
                password: hashedPassword
            });

            await verificationTokenRepo.toggleVerificationCode(verificationLine.id);

            await userRepo.activateUserAccount(verificationLine.user_id)

            return true;
        },

        async login(email, passworduser) {
            const user = await userRepo.findUserByEmail(email);

            if (!user || !user.password) {
                throw new Error('Email ou mot de passe incorrect');
            }

            if (user.status === 'banned') {
                throw new Error('Votre compte a été suspendu');
            }

            const isPasswordValid = await bcrypt.compare(passworduser, user.password);

            if (!isPasswordValid) {
                throw new Error('Email ou mot de passe incorrect');
            }

            const userRole = user.user_role;

            const { accessToken, refreshToken } = generateTokens({
                id: user.id,
                email: user.email,
                user_role: userRole
            });

            const { password, ...userWithoutPassword } = user;

            return {
                user: userWithoutPassword,
                accessToken,
                refreshToken
            };
        },

        async refresh(refreshToken) {
            if (!refreshToken) {
                throw new Error('Refresh token manquant');
            }

            let decoded;
            try {
                decoded = verifyRefreshToken(refreshToken);
            } catch (err) {
                throw new Error('Refresh token invalide ou expiré');
            }

            const user = await userRepo.findUserById(decoded.id);

            if (!user || user.status === 'banned') {
                throw new Error('Utilisateur introuvable ou suspendu');
            }

            const userRole = user.user_role;

            const tokens = generateTokens({
                id: user.id,
                email: user.email,
                user_role: userRole
            });

            return tokens;
        }
    
    };
};

module.exports = authServiceFactory;