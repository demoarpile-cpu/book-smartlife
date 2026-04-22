import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

console.log("Starting debug script...");
console.log("DB Host:", process.env.MYSQLHOST);

async function run() {
    let connection;
    try {
        console.log("Connecting...");
        connection = await mysql.createConnection({
            host: process.env.MYSQLHOST,
            port: parseInt(process.env.MYSQLPORT),
            user: process.env.MYSQLUSER,
            password: process.env.MYSQLPASSWORD,
            database: process.env.MYSQLDATABASE,
            connectTimeout: 20000 
        });
        console.log("Connected!");

        const [users] = await connection.query("SELECT id, email, firstname, is_active FROM users ORDER BY id DESC LIMIT 5");
        console.table(users);

        const [pending] = await connection.query("SELECT id, email, firstname, created_at FROM pending_signups ORDER BY created_at DESC LIMIT 5");
        console.table(pending);

        const [serdar] = await connection.query("SELECT id, email, firstname FROM users WHERE email LIKE '%serdar%'");
        console.log("Serdar Search Result:");
        console.table(serdar);

    } catch (error) {
        console.error("DEBUG ERROR:", error);
    } finally {
        if (connection) await connection.end();
        console.log("Done.");
        process.exit(0);
    }
}
run();
