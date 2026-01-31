import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// NOTE: run only in development and on a database with clean tables with no existing rows.

const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
});
const userCount = 20;
const websiteCount = 12;
const maxExtraUsersPerWebsite = 3;

console.log(`Successfully connected to DB ${process.env.DB_NAME}`);

for(let i = 1; i <= userCount; i++) {
    await connection.query(
        `
        INSERT INTO users (id, name, email)
        VALUES (?, ?, ?); 
        `,
        [i, `user${i}`, `user${i}@email.com`]
    );
}

for(let i = 1; i <= websiteCount; i++) {
    await connection.query(
        `
        INSERT INTO websites (id)
        VALUES (?);
        `,
        [i]
    );

    const targetUserId = Math.ceil(Math.random() * userCount);

    await connection.query(
        `
        INSERT INTO user_websites (user_id, website_id)
        VALUES (?, ?);
        `,
        [targetUserId, i]
    );
}

for(let i = 1; i <= websiteCount; i++) {
    const extraUsers = Math.floor(Math.random() * (maxExtraUsersPerWebsite + 1));
    
    let added = 0;

    while(added < extraUsers) {
        const targetUserId = Math.ceil(Math.random() * userCount);

        const [log] = await connection.query(
            `
            INSERT IGNORE INTO user_websites (user_id, website_id)
            VALUES (?, ?);
            `,
            [targetUserId, i]
        );

        if(
            typeof log === "object" &&
            log !== null &&
            "affectedRows" in log &&
            log.affectedRows === 1
        ) {
            added++;
        }
    }
}

connection.end();

console.log(`Exited`);