const { Client } = require('pg')

/* Check if node server can connect to DB before spin it up  */

const checkDBConn = async () => {
    if (!process.env.DATABASE_URL) {
        console.error('DATABASE URL not found')
        process.exit(1) 
    }

    const client = new Client({
        connectionString: process.env.DATABASE_URL
    })

    try {
        await client.connect()
        console.info("Successfully connect to DB")
    } catch (err) {
        console.error({err})
    } finally {
        await client.end()
    }
}

module.exports = checkDBConn

