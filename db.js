const mysql = require('mysql2');
require('dotenv').config();

// Prioritize explicit DB environment variables over automatic MYSQL_URL if MYSQL_URL has wrong defaults
const pool = mysql.createPool({
    host: process.env.DB_HOST || process.env.MYSQLHOST || 'localhost',
    user: process.env.DB_USER || process.env.MYSQLUSER || 'root',
    password: process.env.DB_PASSWORD || process.env.MYSQLPASSWORD || 'Leviathan2$$3',
    database: process.env.DB_NAME || process.env.MYSQLDATABASE || 'berger_helpdesk',
    port: process.env.DB_PORT || process.env.MYSQLPORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool.promise();