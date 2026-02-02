import mysql from "mysql2/promise";
import { describe, it, expect } from "bun:test";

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
            const [userRows] = await connection.query(
                `SELECT created_at AS userCreationDate FROM users WHERE id = ?;`,
                [row.user_id]
            );
            const [{ userCreationDate }] = userRows as { userCreationDate: Date }[];
            const userCreationTimestamp = userCreationDate.getTime() / 1000;

            const [websiteRows] = await connection.query(
                `SELECT created_at AS websiteCreationDate FROM websites WHERE id = ?;`,
                [row.website_id]
            );
            const [{ websiteCreationDate }] = websiteRows as { websiteCreationDate: Date }[];
            const websiteCreationTimestamp = websiteCreationDate.getTime() / 1000;

            if(row.user_id === 1 && row.website_id === 1) {
                expect(userCreationTimestamp).toBe(websiteCreationTimestamp);
                continue;
            }

            expect(userCreationTimestamp).toBeLessThan(websiteCreationTimestamp);
        }
    })
})