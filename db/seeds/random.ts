import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
});

console.log(`Successfully connected to DB ${process.env.DB_NAME}`);

// seed script here

connection.end();

console.log(`Exited`);