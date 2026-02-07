import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

interface Range {
    from: MySQLDateString,
    to: MySQLDateString,
    bucket: string,
}

type MySQLDateString = `${number}-${number}-${number} ${number}:${number}:${number}`;

export async function fetchCountFromTable(range: Range, ...tables: string[]) {
	const connection = await createMySQLConnection();

	try {
		const snapshots: Record<string, MySQLDateString | number>[] = [];

		for (const table of tables) {
            const timeGap = 
                range.bucket === "WEEK" 
                ? 7 * 24 * 60 * 60 * 1000
                : 24 * 60 * 60 * 1000;
            const unixEndRange = new Date(range.to).getTime();
            let unixFrom = new Date(range.from).getTime();
            let unixTo = new Date(unixFrom + timeGap).getTime();

            while((unixFrom + 1) < unixEndRange) { // TEMPORARY FIX: 1 added to avoid accidental calculation error.
                let mySqlFrom = getMySQLDateFormatFromJSDate(
                    new Date(unixFrom)
                );
                let mySqlTo = getMySQLDateFormatFromJSDate(
                    new Date(unixTo)
                );

                const [rows] = await connection.query(
                    `SELECT COUNT(*) AS count FROM ??
                    WHERE created_at BETWEEN '${mySqlFrom}' AND '${mySqlTo}';`,
                    [table],
                );

                const [{ count }] = rows as {count: number}[];
                const snapshot = {
                    from: mySqlFrom,
                    to: mySqlTo,
                    count: count,
                }

                snapshots.push(snapshot);

                unixFrom += timeGap;
                unixTo += timeGap;
            }
		}

        return snapshots;
	} catch(e) {
        console.error(e);
    } finally {
		connection.end();
	}
}

export async function fetchTimeToFirstPublish() {
    const connection = await createMySQLConnection();

    try {
        const [rows] = await connection.query(
            `SELECT * FROM user_websites WHERE user_role = "PUBLISHER";`
        );

        let total = 0;
        let TTFPSumInUnixTime = 0;
        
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

            const TTFP = websiteCreationTimestamp - userCreationTimestamp;

            TTFPSumInUnixTime += TTFP;
            total++;
        }

        const TTFPAverageInDays = Math.round((TTFPSumInUnixTime / total) / 60 / 60 / 24);
        
        return TTFPAverageInDays;
    } catch(e) {
        console.error(e);
    } finally {
        connection.end();
    }
}

export async function fetchPaidMemberCount(range: Range) {
    const connection = await createMySQLConnection();

    try {
        const snapshots: Record<string, MySQLDateString | number>[] = [];
        const timeGap = 
            range.bucket === "WEEK" 
            ? 7 * 24 * 60 * 60 * 1000
            : 24 * 60 * 60 * 1000;
        const unixEndRange = new Date(range.to).getTime();
        let unixFrom = new Date(range.from).getTime();
        let unixTo = new Date(unixFrom + timeGap).getTime();

        while((unixFrom + 1) < unixEndRange) { // TEMPORARY FIX: 1 added to avoid accidental calculation error.
            let mySqlFrom = getMySQLDateFormatFromJSDate(
                new Date(unixFrom)
            );
            let mySqlTo = getMySQLDateFormatFromJSDate(
                new Date(unixTo)
            );

            const [rows] = await connection.query(
                `SELECT COUNT(*) AS count FROM users
                WHERE
                    membership_type != 'FREE' AND 
                    created_at BETWEEN '${mySqlFrom}' AND '${mySqlTo}';`,
            );

            const [{ count }] = rows as {count: number}[];
            const snapshot = {
                from: mySqlFrom,
                to: mySqlTo,
                count: count,
            }

            snapshots.push(snapshot);

            unixFrom += timeGap;
            unixTo += timeGap;
        }

        return snapshots;
	} catch(e) {
        console.error(e);
    } finally {
		connection.end();
	}
}

export async function fetchFreeToPaidConversionTime() {
    const connection = await createMySQLConnection();

    try {
        const [rows] = await connection.query(
            `SELECT paid_membership_start_date, created_at FROM users WHERE membership_type != "FREE";`
        );

        let total = 0;
        let FTPSumInUnixTime = 0;
        
        for (
            const row of rows as {
                paid_membership_start_date: Date,
                created_at: Date,
            }[]
        ) {
            const userCreationTimestamp = row.created_at.getTime() / 1000;
            const paidMembershipStartTimestamp = row.paid_membership_start_date.getTime() / 1000;

            const FTPT = paidMembershipStartTimestamp - userCreationTimestamp;

            FTPSumInUnixTime += FTPT;
            total++;
        }

        const FTPAverageInDays = Math.round((FTPSumInUnixTime / total) / 60 / 60 / 24);
        
        return FTPAverageInDays;
    } catch(e) {
        console.error(e);
    } finally {
        connection.end();
    }
}

export async function fetchTierDistribution() {
    const connection = await createMySQLConnection();

    try {
        const [freeRows] = await connection.query(
            `SELECT COUNT(*) AS free FROM users WHERE membership_type = "FREE";`
        );
        const [{ free }] = freeRows as { free: number }[];

        const [paidRows] = await connection.query(
            `SELECT COUNT(*) AS paid FROM users WHERE membership_type = "PAID";`
        );
        const [{ paid }] = paidRows as { paid: number }[]; 

        const [premiumRows] = await connection.query(
            `SELECT COUNT(*) AS premium FROM users WHERE membership_type = "PREMIUM";`
        );
        const [{ premium }] = premiumRows as { premium: number }[]; 
        
        return {
            free, 
            paid,
            premium
        };
    } catch(e) {
        console.error(e);
    } finally {
        connection.end();
    }
}

export async function fetchMRR(range: Range) {
    const connection = await createMySQLConnection();

    try {
        const snapshots: Record<string, MySQLDateString | number>[] = [];
        const timeGap = 30 * 24 * 60 * 60 * 1000;
        const unixEndRange = new Date(range.to).getTime();
        let unixFrom = new Date(range.from).getTime();
        let unixTo = new Date(unixFrom + timeGap).getTime();

        while((unixFrom + 1) < unixEndRange) {
            let mySqlFrom = getMySQLDateFormatFromJSDate(
                new Date(unixFrom)
            );
            let mySqlTo = getMySQLDateFormatFromJSDate(
                new Date(unixTo)
            );

            const [paidUsers] = await connection.query(
                `SELECT COUNT(*) AS paid 
                FROM users 
                WHERE 
                    membership_type = "PAID" AND
                    paid_membership_start_date BETWEEN '${mySqlFrom}' AND '${mySqlTo}';`
            );
            const [{ paid }] = paidUsers as { paid: number }[];
            const [premiumUsers] = await connection.query(
                `SELECT COUNT(*) AS premium 
                FROM users 
                WHERE 
                    membership_type = "PREMIUM" AND
                    paid_membership_start_date BETWEEN '${mySqlFrom}' AND '${mySqlTo}';`
            );
            const [{ premium }] = premiumUsers as { premium: number }[];

            const MRRInUSD = paid * 7.99 + premium * 24.99;

            const snapshot = {
                from: mySqlFrom,
                to: mySqlTo,
                mrr: MRRInUSD
            } 

            snapshots.push(snapshot);

            unixFrom += timeGap;
            unixTo += timeGap;
        }

        snapshots.forEach(s => console.log(s));

        return snapshots;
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

function getMySQLDateFormatFromJSDate(date: Date): MySQLDateString {
	return date
		.toISOString()
		.split("")
		.map((char) => (char === "Z" || char === "T" ? " " : char))
		.join("").trim() as MySQLDateString;
}

export function parseRange(range: string): Range {
    const oneWeekInSeconds = 7 * 24 * 60 * 60;
    const oneMonthInSeconds = 30 * 24 * 60 * 60;
    const threeMonthsInSeconds = oneMonthInSeconds * 3;
    const nowTimestamp = new Date().getTime();
    
    switch (range) {
        case "1w": 
            return {
                to: getMySQLDateFormatFromJSDate(new Date()),
                from: getMySQLDateFormatFromJSDate(new Date(nowTimestamp - (oneWeekInSeconds * 1000))),
                bucket: "DAY",
            };
        case "1m": 
            return {
                to: getMySQLDateFormatFromJSDate(new Date()),
                from: getMySQLDateFormatFromJSDate(new Date(nowTimestamp - (oneMonthInSeconds * 1000))),
                bucket: "WEEK",
            };
        case "3m": 
            return {
                to: getMySQLDateFormatFromJSDate(new Date()),
                from: getMySQLDateFormatFromJSDate(new Date(nowTimestamp - (threeMonthsInSeconds * 1000))),
                bucket: "WEEK",
            };
        default:
            return {
                to: getMySQLDateFormatFromJSDate(new Date()),
                from: getMySQLDateFormatFromJSDate(new Date(nowTimestamp - (oneWeekInSeconds * 1000))),
                bucket: "DAY",
            };
    }
}
