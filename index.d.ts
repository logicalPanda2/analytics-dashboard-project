interface DateRange {
	from: MySQLDateString;
	to: MySQLDateString;
	bucket: string;
}

type MySQLDateString =
	`${number}-${number}-${number} ${number}:${number}:${number}`;

type GraphSeries = Record<string, MySQLDateString | number>[];

interface DashboardClientProps {
    data: {
        userSeries: GraphSeries | undefined,
        websiteSeries: GraphSeries | undefined,
        mrrSeries: GraphSeries | undefined,
        paidUserSeries: GraphSeries | undefined,
        TTFP: number | undefined,
        FTPConversionTime: number | undefined,
        tierDistribution: {
            free: number;
            paid: number;
            premium: number;
        } | undefined,
        totalCounts: Record<string, number> | undefined,
    },
    range: string,
}