const express = require('express');
const router = express.Router();
const pool = require('./../../db/conn.js')


const userRepositoryFactory = require('./user.repository.js');
const userRepo = userRepositoryFactory(pool)

const verificationTokenFactory = require('./verification-token.repository.js');
const verificationTokenRepo = verificationTokenFactory(pool)

const authServiceFactory = require('./auth.service.js');
const authControllerFactory = require('./auth.controller.js');

const authService = authServiceFactory(userRepo, verificationTokenRepo);
const authController = authControllerFactory(authService);

const validatorMiddleware = require('./../../middlewares/validator.middleware.js');
const authValidator = require('./../../validators/auth.validators.js');
const isAuthenticated = require('../../middlewares/isAuthenticated.middleware');

router.post(
    '/create-password',
    validatorMiddleware(authValidator.createPassword),
    authController.createPassword
);

router.post(
    '/login',
    validatorMiddleware(authValidator.login),
    authController.login
);

router.post('/refresh', authController.refresh);

router.post('/logout', isAuthenticated, authController.logout);

module.exports = router;