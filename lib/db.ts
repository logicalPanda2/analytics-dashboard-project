import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export async function fetchCountFromTables(...tables: string[]) {
	const connection = await createMySQLConnection();

	try {
		const counts: Record<string, number> = {};

		for (const table of tables) {
			const [rows] = await connection.query(
				`SELECT COUNT(*) AS count FROM ??;`,
				[table],
			);

			const [{ count }] = rows as { count: number }[];

			counts[table] = count;
		}

		return Object.entries(counts);
	} catch(e) {
        console.error(e);
    } finally {
		connection.end();
	}
}

export async function createMySQLConnection() {
    return await mysql.createConnection({
		host: process.env.DB_HOST,
		user: process.env.DB_USER,
		database: process.env.DB_NAME,
		password: process.env.DB_PASSWORD,
	});
}
