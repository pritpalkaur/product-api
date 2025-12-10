import sql from "mssql";

// SQL Server configuration
const config = {
    user: 'user1',
    password: 'password',
    server: 'PRITI_LAPTOP', // your server name
    database: 'ProductsDb',
    options: {
        encrypt: false, // use true if connecting to Azure SQL
        trustServerCertificate: true // required for local dev
    }
};

// Function to get a connection pool
export async function getConnection() {
    try {
        const pool = await sql.connect(config);
        return pool;
    } catch (err) {
        console.error('Database connection failed:', err);
        throw err;
    }
}
