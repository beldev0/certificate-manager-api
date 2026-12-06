const verificationTokenRepositoryFactory = (pool) => {
    return {
        async createVerificationToken(user_id, code) {
            const result = await pool.query(`
                INSERT INTO verification_tokens(user_id, code) VALUES ($1, $2)
            `, [user_id, code])
            return result.rowsCount
        },

        async toggleVerificationCode(id) {
            const result = await pool.query(`
                UPDATE verification_tokens SET is_used = TRUE WHERE id  = $1
            `, [id])
            return result.rowsCount
        },

        async getVerificationLine(code) {
            const result = await pool.query(`
                SELECT * FROM verification_tokens WHERE code = $1
                `, [code])
            return result.rows[0] ?? null
        }
    }
}

module.exports = verificationTokenRepositoryFactory