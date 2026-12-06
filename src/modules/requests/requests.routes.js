const express = require('express');
const router = express.Router();

const pool = require('../../db/conn');
const requestRepositoryFactory = require('./requestsRepo');
const rejectionReasonRepositoryFactory = require('./rejectionReasonRepo.js');
const requestServiceFactory = require('./requests.service');
const requestControllerFactory = require('./requests.controller');
const isAuthenticated = require('../../middlewares/isAuthenticated.middleware');
const validatorMiddleware = require('../../middlewares/validator.middleware');
const requestValidator = require('./../../validators/requests.validators');

const requestRepo = requestRepositoryFactory(pool);
const rejectionReasonRepo = rejectionReasonRepositoryFactory(pool);
const requestService = requestServiceFactory(requestRepo, rejectionReasonRepo);
const requestController = requestControllerFactory(requestService);

// Création d'une demande 
router.post(
    '/',
    validatorMiddleware(requestValidator.createRequest),
    requestController.createRequest
);

// Listing des requests
router.get(
    '/',
    isAuthenticated,
    requestController.getAllRequests
);

// Consulter les 30 dernières demandes d'un usager par NPI avec filtre status
router.get(
    '/npi/:npi',
    requestController.getRequestsByNpi
);

// Suivi d'une demande par ID 
router.get(
    '/:id',
    requestController.getRequestById
);

// Mise ajout du status d'une requests
router.patch(
    '/:id/status',
    isAuthenticated,
    validatorMiddleware(requestValidator.updateStatus),
    requestController.updateRequestStatus
);

module.exports = router;