import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// NOTE: run only in development and on a database with clean tables with no existing rows.

function generateRandomMembershipType() {
    const rand = Math.random();

    if(rand > 0.9) return "PREMIUM";
    if(rand > 0.6 && rand < 0.9) return "PAID";
    if(rand < 0.6) return "FREE";
}

function getMembershipStartDateFromCreationTimestamp(timestamp: number) {
    const maxDelay = 60 * 60 * 24 * 75; 
    const delay = Math.floor(Math.random() * (maxDelay + 1));
    const startDate = new Date((timestamp + delay) * 1000);
    const ISOString = startDate.toISOString();
    const startTimestamp = ISOString.split("").map(
        char => char === "Z" || char === "T"
        ? " "
        : char
    ).join("");

    return startTimestamp;
}

const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
});
const userCount = 100;
const websiteCount = 25;
const maxExtraUsersPerWebsite = 3;
const UNIX_START_DATE = new Date("2025-10-01T00:00:00Z").getTime() / 1000;
const UNIX_END_DATE = new Date("2026-01-01T00:00:00Z").getTime() / 1000;
const FIRST_USER_TIMESTAMP = 
new Date((UNIX_START_DATE + (60 * 60 * 24)) * 1000)
.toISOString().split("").map(
    char => char === "Z" || char === "T"
    ? " "
    : char
).join("");
const FIRST_WEBSITE_TIMESTAMP = 
new Date((UNIX_START_DATE + (60 * 60 * 24 * 4)) * 1000)
.toISOString().split("").map(
    char => char === "Z" || char === "T"
    ? " "
    : char
).join("");

console.log(`Successfully connected to DB ${process.env.DB_NAME}`);

for(let i = 1; i <= userCount; i++) {
    const randomUnixTimeStamp = Math.floor(Math.random() * (UNIX_END_DATE - UNIX_START_DATE + 1)) + UNIX_START_DATE;
    const date = new Date(randomUnixTimeStamp * 1000);
    const ISOString = date.toISOString();
    const timestamp = ISOString.split("").map(
        char => char === "T" || char === "Z"
        ? " "
        : char
    ).join("");
    const membershipType = generateRandomMembershipType();
    const membershipStartDate = membershipType !== "FREE" ? getMembershipStartDateFromCreationTimestamp(randomUnixTimeStamp) : null;
    
    await connection.query(
        `
        INSERT INTO users (id, name, email, membership_type, paid_membership_start_date, created_at)
        VALUES (?, ?, ?, ?, ?, ?); 
        `,
        [
            i, 
            `user${i}`, 
            `user${i}@email.com`, 
            membershipType, 
            membershipStartDate, 
            i === 1 ? FIRST_USER_TIMESTAMP : timestamp]
    );
}

for(let i = 1; i <= websiteCount; i++) {
    const randomUnixTimeStamp = Math.floor(Math.random() * (UNIX_END_DATE - UNIX_START_DATE + 1)) + UNIX_START_DATE;
    const date = new Date(randomUnixTimeStamp * 1000);
    const ISOString = date.toISOString();
    const timestamp = ISOString.split("").map(
        char => char === "T" || char === "Z"
        ? " "
        : char
    ).join("");

    await connection.query(
        `
        INSERT INTO websites (id, created_at)
        VALUES (?, ?);
        `,
        [i, i === 1 ? FIRST_WEBSITE_TIMESTAMP : timestamp]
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