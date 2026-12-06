const requestRepositoryFactory = (pool) => {
    return {
        async createRequest({ npi, type, number }) {
            const result = await pool.query(`
                INSERT INTO requests(npi, type, number) VALUES ($1, $2, $3) RETURNING *
            `, [npi, type, number])
            return result.rows[0]
        },

        async findRequestById(id) {
            const result = await pool.query(`
                SELECT 
                    r.*,
                    rr.reason AS rejection_reason,
                    rr.created_at AS rejected_at
                FROM requests r
                LEFT JOIN rejection_reason rr ON r.id = rr.request_id
                WHERE r.id = $1
            `, [id])
            return result.rows[0] ?? null
        },

        async updateRequestStatus(id, status) {
            const result = await pool.query(`
                UPDATE requests SET status = $1 WHERE id = $2 RETURNING *
            `, [status, id])
            return result.rows[0] ?? null
        },

        async getAllRequests(page = 1) {
            const limit = 20
            const offset = (page - 1) * limit
            const result = await pool.query(`
                SELECT 
                    r.*,
                    rr.reason AS rejection_reason,
                    rr.created_at AS rejected_at
                FROM requests r
                LEFT JOIN rejection_reason rr ON r.id = rr.request_id
                ORDER BY r.created_at DESC 
                LIMIT $1 OFFSET $2
            `, [limit, offset])
            return result.rows
        },

        async getLast30RequestsByNpi(npi, status = null) {
            const params = [npi]
            let statusFilter = ''

            if (status) {
                params.push(status)
                statusFilter = `AND r.status = $2`
            }

            const result = await pool.query(`
                SELECT 
                    r.*,
                    rr.reason AS rejection_reason,
                    rr.created_at AS rejected_at
                FROM requests r
                LEFT JOIN rejection_reason rr ON r.id = rr.request_id
                WHERE r.npi = $1 ${statusFilter}
                ORDER BY r.created_at DESC 
                LIMIT 30
            `, params)
            return result.rows
        }
    
    }
}

module.exports = requestRepositoryFactory