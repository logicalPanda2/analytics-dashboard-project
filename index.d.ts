interface DateRange {
	from: MySQLDateString;
	to: MySQLDateString;
	bucket: string;
}

type MySQLDateString =
	`${number}-${number}-${number} ${number}:${number}:${number}`;

type GraphSeries = Record<string, MySQLDateString | number>[];