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

        console.log("Listing some active subscriptions:");
        const [active] = await connection.query("SELECT id, user_id, end_date, is_active FROM subscriptions WHERE is_active = 1 LIMIT 5");
        console.table(active);

        console.log("\nListing some users and their is_active status:");
        const [users] = await connection.query("SELECT id, email, is_active FROM users LIMIT 5");
        console.table(users);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}
run();
