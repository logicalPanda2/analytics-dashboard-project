import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// NOTE: run only in development and on a database with clean tables with no existing rows.

function generateRandomMembershipType() {
	const rand = Math.random();

	if (rand > 0.9) return "PREMIUM";
	if (rand > 0.6 && rand < 0.9) return "PAID";
	if (rand < 0.6) return "FREE";
}

function getMembershipStartDateFromCreationTimestamp(timestamp: number) {
	const seventyFiveDaysInSeconds = 60 * 60 * 24 * 75;
	const delay = Math.floor(Math.random() * (seventyFiveDaysInSeconds + 1));
	const startDate = new Date((timestamp + delay) * 1000);
	const ISOString = startDate.toISOString();
	const startTimestamp = ISOString.split("")
		.map((char) => (char === "Z" || char === "T" ? " " : char))
		.join("");

	return startTimestamp;
}

function convertToMilliseconds(seconds: number) {
	return seconds * 1000;
}

function convertToSeconds(milliseconds: number) {
	return milliseconds / 1000;
}

function getMySQLDateFormatFromJSDate(date: Date) {
	return date
		.toISOString()
		.split("")
		.map((char) => (char === "Z" || char === "T" ? " " : char))
		.join("");
}

function getTimeStampNow() {
    return convertToSeconds(
        new Date().getTime()
    );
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
const estimatedSixMonthsInMilliseconds = 60 * 60 * 24 * 30 * 6 * 1000;
const UNIX_END_TIMESTAMP = Math.round(convertToSeconds(
	new Date().getTime(),
));
const UNIX_START_TIMESTAMP = Math.round(convertToSeconds(
	new Date(new Date().getTime() - estimatedSixMonthsInMilliseconds).getTime(),
));
const FIRST_CREATION_DATE = getMySQLDateFormatFromJSDate(
	new Date(convertToMilliseconds(UNIX_START_TIMESTAMP)),
);

console.log(`Successfully connected to DB ${process.env.DB_NAME}`);

for (let i = 1; i <= userCount; i++) {
	const randomUnixTimeStamp =
		Math.floor(
			Math.random() * (UNIX_END_TIMESTAMP - UNIX_START_TIMESTAMP + 1),
		) + UNIX_START_TIMESTAMP;
	const mySqlDate = getMySQLDateFormatFromJSDate(
		new Date(convertToMilliseconds(randomUnixTimeStamp)),
	);

	await connection.query(
		`
        INSERT INTO users (id, name, email, created_at)
        VALUES (?, ?, ?, ?); 
        `,
		[
			i,
			`user${i}`,
			`user${i}@email.com`,
			i === 1 ? FIRST_CREATION_DATE : mySqlDate,
		],
	);
}

let paidUsers = 0;
const goodPaidUserAmount = 41;
while(paidUsers < goodPaidUserAmount) {
    const targetUserId = Math.ceil(Math.random() * userCount);
    const [userRows] = await connection.query(
            `SELECT created_at AS userCreationDate FROM users WHERE id = ?;`,
            [targetUserId]
        );
    const [{ userCreationDate }] = userRows as { userCreationDate: Date }[];
    const randomUserTimeStamp = userCreationDate.getTime() / 1000;

    const membershipType = generateRandomMembershipType();

    if(membershipType === "FREE") continue;

	const membershipStartDate = getMembershipStartDateFromCreationTimestamp(randomUserTimeStamp);    
    const membershipStartTimestamp = convertToSeconds(
        new Date(membershipStartDate).getTime()
    );
    
    if(membershipStartTimestamp > getTimeStampNow()) {
        continue;
    } else {
        await connection.query(
            `UPDATE users SET membership_type = ? WHERE id = ?`,
            [membershipType, targetUserId]
        );

        await connection.query(
            `UPDATE users SET paid_membership_start_date = ? WHERE id = ?`,
            [membershipStartDate, targetUserId]
        );

        paidUsers++;
    }
}

for (let i = 1; i <= websiteCount; i++) {
	const randomUnixTimeStamp =
		Math.floor(
			Math.random() * (UNIX_END_TIMESTAMP - UNIX_START_TIMESTAMP + 1),
		) + UNIX_START_TIMESTAMP;
	const mySqlDate = getMySQLDateFormatFromJSDate(
		new Date(convertToMilliseconds(randomUnixTimeStamp)),
	);

	await connection.query(
		`
        INSERT INTO websites (id, created_at)
        VALUES (?, ?);
        `,
		[i, i === 1 ? FIRST_CREATION_DATE : mySqlDate],
	);

	let targetUserId;

    let validUserNotFound = true;

    while(validUserNotFound && i !== 1) {
        targetUserId = Math.ceil(Math.random() * userCount);

        const [userRows] = await connection.query(
            `SELECT created_at AS userCreationDate FROM users WHERE id = ?;`,
            [targetUserId]
        );
        const [{ userCreationDate }] = userRows as { userCreationDate: Date }[];
        const userCreationTimestamp = userCreationDate.getTime() / 1000;

        const [websiteRows] = await connection.query(
            `SELECT created_at AS websiteCreationDate FROM websites WHERE id = ?;`,
            [i]
        );
        const [{ websiteCreationDate }] = websiteRows as { websiteCreationDate: Date }[];
        const websiteCreationTimestamp = websiteCreationDate.getTime() / 1000;

        if(userCreationTimestamp < websiteCreationTimestamp) validUserNotFound = false;
    }

	await connection.query(
		`
        INSERT INTO user_websites (user_id, website_id, user_role)
        VALUES (?, ?, ?);
        `,
		[i === 1 ? i : targetUserId, i, "PUBLISHER"],
	);
}

for(let i = 1; i <= userCount; i++) {
    const [rows] = await connection.query(
        `SELECT COUNT(*) AS publishedSites FROM user_websites WHERE user_id = ? AND user_role = "PUBLISHER";`,
        [i]
    );

    const [{ publishedSites }] = rows as { publishedSites: number }[];

    if(publishedSites > 0) await connection.query(
        `UPDATE users SET published_sites = ? WHERE id = ?;`,
        [publishedSites, i]
    );
}

for (let i = 1; i <= websiteCount; i++) {
	const extraUsers = Math.floor(
		Math.random() * (maxExtraUsersPerWebsite + 1),
	);

	let added = 0;

	while (added < extraUsers) {
		const targetUserId = Math.ceil(Math.random() * userCount);

		const [log] = await connection.query(
			`
            INSERT IGNORE INTO user_websites (user_id, website_id, user_role)
            VALUES (?, ?, ?);
            `,
			[targetUserId, i, "CONTRIBUTOR"],
		);

		if (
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
