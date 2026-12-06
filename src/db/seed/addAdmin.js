const bcrypt = require('bcryptjs')

const pool = require('./../conn.js')

const userRepositoryFactory = require('./../../modules/auth/user.repository.js')

const userRepo = userRepositoryFactory(pool)

const createAdminUser = async () => {
    try {
        const user = await userRepo.findAdminUser()
        
        if (!user) {
            if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PWD) {
                console.error("Create admin failed. ADMIN_EMAIL or ADMIN_PWD is missing")
                process.exit(1)
            } else {
                const adminMail = process.env.ADMIN_EMAIL
                const adminPwd = await bcrypt.hash(process.env.ADMIN_PWD, 10)
                const user = {
                    email: adminMail,
                    password: adminPwd,
                    role: 'admin',
                    status : 'active'
                }
    
                await userRepo.createUser(user)
                console.info('Admin user created')
            }
        } 

    } catch (err) { 
        console.log(err.message)
    }

}

module.exports = createAdminUser
