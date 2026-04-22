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

        const [users] = await connection.query("SELECT * FROM users WHERE id = 225");
        console.log("User 225 Data:");
        console.table(users);

        const [subs] = await connection.query("SELECT * FROM subscriptions WHERE user_id = 225");
        console.log("User 225 Subscriptions:");
        console.table(subs);

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}
run();
