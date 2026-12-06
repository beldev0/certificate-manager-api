
const ALLOWED_STATUSES = ['pending', 'validated', 'rejected'];

const requestControllerFactory = (requestService) => {
    return {
        async createRequest(req, res, next) {
            try {
                const { npi, type, number } = req.body;

                const createdRequest = await requestService.createRequest({
                    npi,
                    type,
                    number
                });

                return res.status(201).json({
                    id: createdRequest.id,
                    message: 'Votre demande est en cours de traitement'
                });
            } catch (error) {
                next(error);
            }
        },

        async getRequestById(req, res, next) {
            try {
                const { id } = req.params;

                const request = await requestService.getRequestById(id);

                return res.status(200).json({
                    success: true,
                    data: request
                });
            } catch (error) {
                if (error.message === 'Demande introuvable') {
                    return res.status(404).json({ message: error.message });
                }
                next(error);
            }
        },

        async getAllRequests(req, res, next) {
            try {
                const { page } = req.query;
                const result = await requestService.getAllRequests(page);

                return res.status(200).json({
                    success: true,
                    ...result
                });
            } catch (error) {
                next(error);
            }
        },

        async updateRequestStatus(req, res, next) {
            try {
                const { id } = req.params;

                const { status, reason } = req.body;

                const result = await requestService.updateRequestStatus(id, { status, reason });

                return res.status(200).json({
                    success: true,
                    message: status === 'validated' ? 'Demande validée avec succès' : 'Demande rejetée avec succès',
                    data: result
                });
            } catch (error) {
                if (error.message === 'Demande introuvable') {
                    return res.status(404).json({ message: error.message });
                }
                if (error.message.startsWith('Impossible de modifier une demande déjà')) {
                    return res.status(400).json({ message: error.message });
                }
                next(error);
            }
        },

        async getRequestsByNpi(req, res, next) {
            try {
                const { npi } = req.params;
                const { status } = req.query;

                if (status && !ALLOWED_STATUSES.includes(status)) {
                    return res.status(400).json({
                        message: "Le filtre status doit être 'pending', 'validated' ou 'rejected'"
                    });
                }

                const requests = await requestService.getRequestsByNpi(npi, status);

                return res.status(200).json({
                    success: true,
                    count: requests.length,
                    data: requests
                });
            } catch (error) {
                next(error);
            }
        },
    };
};

module.exports = requestControllerFactory;