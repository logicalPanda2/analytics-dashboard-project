export function getMySQLDateFormatFromJSDate(date: Date): MySQLDateString {
	return date
		.toISOString()
		.split("")
		.map((char) => (char === "Z" || char === "T" ? " " : char))
		.join("")
		.trim() as MySQLDateString;
}

export function convertToMilliseconds(seconds: number) {
	return seconds * 1000;
}

export function convertToSeconds(milliseconds: number) {
	return milliseconds / 1000;
}

export function getTimeStampNow() {
	return convertToSeconds(new Date().getTime());
}