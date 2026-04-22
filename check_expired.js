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

        const today = new Date().toISOString().slice(0, 19).replace('T', ' ');
        console.log(`Current Date (ISO): ${today}`);

        const [expired] = await connection.query(
            "SELECT id, user_id, end_date, is_active FROM subscriptions WHERE end_date < ? AND is_active = 1 LIMIT 10",
            [today]
        );
        console.log("Found expired but active subscriptions:");
        console.table(expired);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}
run();
