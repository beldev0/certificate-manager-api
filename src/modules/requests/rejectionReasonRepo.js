const rejectionReasonRepositoryFactory = (pool) => {
    return {
        async createRejectionReason({ reason, request_id }) {
            const result = await pool.query(`
                INSERT INTO rejection_reason(reason, request_id) VALUES ($1, $2) RETURNING *
            `, [reason, request_id])
            return result.rows[0]
        },

        async findByRequestId(request_id) {
            const result = await pool.query(`
                SELECT * FROM rejection_reason WHERE request_id = $1
            `, [request_id])
            return result.rows[0] ?? null
        }
    }
}

module.exports = rejectionReasonRepositoryFactory