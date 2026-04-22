import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const SHOPIER_PAT = process.env.SHOPIER_PAT;
const SHOPIER_API_BASE = "https://shopier.com/api/v1";

async function testOrder(orderId) {
    try {
        console.log(`Testing Shopier API for order: ${orderId}`);
        const response = await fetch(`${SHOPIER_API_BASE}/orders/${orderId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${SHOPIER_PAT}`,
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });

        console.log(`Response Status: ${response.status}`);
        const data = await response.json();
        console.log("Response Data:");
        console.log(JSON.stringify(data, null, 2));
        
        process.exit(0);
    } catch (error) {
        console.error("Error:", error);
        process.exit(1);
    }
}

const orderId = "403188800"; // From user screenshot
testOrder(orderId);
