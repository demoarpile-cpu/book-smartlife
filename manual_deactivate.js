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
        console.log(`Current Date (GMT): ${today}`);

        console.log("Checking for expired active subscriptions (including user_id 0):");
        const [rows] = await connection.query(
            "SELECT id, user_id, end_date, is_active FROM subscriptions WHERE end_date < ? AND is_active = 1",
            [today]
        );
        console.table(rows);

        if (rows.length > 0) {
            console.log(`Deactivating ${rows.length} subscriptions...`);
            const ids = rows.map(r => r.id);
            const [update] = await connection.query(
                "UPDATE subscriptions SET is_active = 0 WHERE id IN (?)",
                [ids]
            );
            console.log(`✅ Deactivated ${update.affectedRows} subscriptions.`);

            // Now update users
            const [userUpdate] = await connection.query(`
                UPDATE users u
                SET u.is_active = 0
                WHERE u.id NOT IN (
                    SELECT user_id FROM subscriptions WHERE is_active = 1
                ) AND u.is_active = 1 AND u.id != 0
            `);
            console.log(`✅ Deactivated ${userUpdate.affectedRows} users.`);
        } else {
            console.log("No expired active subscriptions found.");
        }

        process.exit(0);
    } catch (error) {
        console.error("ERROR:", error);
        process.exit(1);
    }
}
run();
