import { describe, it } from "node:test";
import mysql from "mysql2/promise";

describe("random seed script", () => {
    it("ensures users only publish websites that has been created after themselves", async () => {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            database: process.env.DB_NAME,
            password: process.env.DB_PASSWORD,
        });

        const [rows] = await connection.query(
            `SELECT * FROM user_websites WHERE user_role = "PUBLISHER";`
        );

        for(
            const row of rows as {
                user_id: number,
                website_id: number,
                user_role: "PUBLISHER",
            }[]
        ) {
            // from the row data:
            // SELECT * FROM users WHERE user_id = row.user_id
            // SELECT * FROM websites where website_id = row.website_id
            // transform both to timestamps and expect(userCreationDate < websiteCreationDate)
        }
    })
})