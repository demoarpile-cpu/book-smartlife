import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function run() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.MYSQLHOST,
            port: parseInt(process.env.MYSQLPORT),
            user: process.env.MYSQLUSER,
            password: process.env.MYSQLPASSWORD,
            database: process.env.MYSQLDATABASE,
        });

        console.log("Checking all shopier payment logs:");
        const [logs] = await connection.query("SELECT * FROM shopier_payment_logs");
        console.table(logs);

        console.log("\nChecking all users (first 100):");
        const [users] = await connection.query("SELECT id, email, is_active FROM users ORDER BY id DESC LIMIT 100");
        const found = users.filter(u => u.email.toLowerCase().includes("serdar"));
        console.log("Filtered users containing 'serdar':");
        console.table(found);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}
run();
