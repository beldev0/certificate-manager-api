const requestServiceFactory = (requestRepo, rejectionReasonRepo) => {
    return {
        async createRequest({ npi, type, number }) {
            const newRequest = await requestRepo.createRequest({
                npi,
                type,
                number: Number(number)
            });

            return newRequest;
        },

        async getRequestById(id) {
            const request = await requestRepo.findRequestById(id);

            if (!request) {
                throw new Error('Demande introuvable');
            }

            return request;
        },

        async getRequestsByNpi(npi, status) {
            const requests = await requestRepo.getLast30RequestsByNpi(npi, status || null);
            return requests;
        },

        async getAllRequests(page = 1) {
            const currentPage = Math.max(1, Number(page) || 1);
            const requests = await requestRepo.getAllRequests(currentPage);

            return {
                page: currentPage,
                limit: 20,
                data: requests
            };
        },

        async updateRequestStatus(id, { status, reason }) {
            const existingRequest = await requestRepo.findRequestById(id);

            if (!existingRequest) {
                throw new Error('Demande introuvable');
            }

            if (existingRequest.status !== 'pending') {
                throw new Error(`Impossible de modifier une demande déjà ${existingRequest.status === 'validated' ? 'validée' : 'rejetée'}`);
            }

            const updatedRequest = await requestRepo.updateRequestStatus(id, status);

            let rejectionReason = null;
            if (status === 'rejected') {
                rejectionReason = await rejectionReasonRepo.createRejectionReason({
                    reason,
                    request_id: id
                });
            }

            return {
                request: updatedRequest,
                rejectionReason
            };
        }
    };
};

module.exports = requestServiceFactory;