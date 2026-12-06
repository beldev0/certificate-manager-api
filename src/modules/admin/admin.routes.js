const router = require('express').Router()
const pool = require('./../../db/conn.js')

const userRepositoryFactory = require('../auth/user.repository');
const userRepo = userRepositoryFactory(pool)
const verificationTokenFactory = require('../auth/verification-token.repository');
const verificationTokenRepo = verificationTokenFactory(pool)

const adminServiceFactory = require('./admin.service.js');
const adminControllerFactory = require('./admin.controller.js');

const adminService = adminServiceFactory(userRepo, verificationTokenRepo);
const adminController = adminControllerFactory(adminService);

const isAdmin = require('./../../middlewares/isAdmin.middleware.js');
const validatorMiddleware = require('./../../middlewares/validator.middleware.js');
const adminValidator = require('./../../validators/admin.validators.js');
const isAuthenticated = require('../../middlewares/isAuthenticated.middleware');

router.post(
    '/create-agent',
    isAuthenticated,
    isAdmin,
    validatorMiddleware(adminValidator.createAgent),
    adminController.createAgent
);
module.exports = router;