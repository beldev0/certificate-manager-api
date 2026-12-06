const userRepositoryFactory = (pool) => {
    return {
        async createUser({ email, password, status, role }) {
            const result = await pool.query(`
                INSERT INTO users(email, password, status, user_role) VALUES ($1, $2, $3, $4) RETURNING *
            `, [email, password ?? null, status ?? 'inactive', role ?? 'agent'])
            return result.rows[0]
        },

        async createPassword({user_id, password}) {
            const result = await pool.query(`
                UPDATE users SET password = $1 WHERE id = $2 
                `, [password, user_id])
            return result.rowsCount
        },

        async findUserById(id) {
            const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id])
            return result.rows[0] ?? null
        },

        async findUserByEmail(email) {
            const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [email])
            return result.rows[0] ?? null
        },

        async findAdminUser() {
            const result = await pool.query(`SELECT id FROM users WHERE user_role = 'admin'`)
            return result.rows[0]
        },

        async bannUser(id) {
            const result = await pool.query(`
                UPDATE users SET status = 'banned' WHERE id = $1
            `, ['id'])
        },

        async activateUserAccount(id) {
            const result = await pool.query(`
                UPDATE users SET status = 'active' WHERE id = $1
                `, [id])
            return result.rowsCount
        }
    }
}

module.exports = userRepositoryFactory