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

        console.log("Listing ALL active subscriptions:");
        const [rows] = await connection.query("SELECT id, user_id, end_date, is_active FROM subscriptions WHERE is_active = 1");
        console.table(rows);

        process.exit(0);
    } catch (error) {
        console.error("ERROR:", error);
        process.exit(1);
    }
}
run();
