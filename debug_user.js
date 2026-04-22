import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  port: parseInt(process.env.MYSQLPORT),
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
});

async function checkUser(email) {
    try {
        console.log(`Checking status for email: ${email}`);
        
        // Check users table
        const [users] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
        console.log("\n--- Users Table ---");
        console.table(users);

        if (users.length > 0) {
            const userId = users[0].id;
            
            // Check subscriptions table
            const [subs] = await pool.query("SELECT * FROM subscriptions WHERE user_id = ?", [userId]);
            console.log("\n--- Subscriptions Table ---");
            console.table(subs);

            // Check shopier_payment_logs table
            const [logs] = await pool.query("SELECT * FROM shopier_payment_logs WHERE email = ?", [email]);
            console.log("\n--- Shopier Payment Logs ---");
            console.table(logs);

            // Check promocode table
            const [promos] = await pool.query("SELECT * FROM promocode WHERE user_id = ?", [userId]);
            console.log("\n--- Promocode Table ---");
            console.table(promos);
        } else {
            console.log("\n❌ User not found in users table.");
        }

        // Check pending_signups table
        const [pending] = await pool.query("SELECT * FROM pending_signups WHERE email = ?", [email]);
        console.log("\n--- Pending Signups Table ---");
        console.table(pending);

        // Also list all shopier payment logs to see if there are any recent ones
        const [allLogs] = await pool.query("SELECT * FROM shopier_payment_logs ORDER BY created_at DESC LIMIT 5");
        console.log("\n--- Recent Shopier Payment Logs (All users) ---");
        console.table(allLogs);

        process.exit(0);
    } catch (error) {
        console.error("Error checking user status:", error);
        process.exit(1);
    }
}

const emailToCheck = "serdarkarasulu@hotmail.com";
checkUser(emailToCheck);
