interface DateRange {
	from: MySQLDateString;
	to: MySQLDateString;
	bucket: string;
}

type MySQLDateString =
	`${number}-${number}-${number} ${number}:${number}:${number}`;

type GraphSeries = {
	from: MySQLDateString;
	to: MySQLDateString;
	count?: number;
	mrr?: number;
}[];

interface DashboardClientProps {
	data: {
		userSeries: GraphSeries | undefined;
		websiteSeries: GraphSeries | undefined;
		mrrSeries: GraphSeries | undefined;
		paidUserSeries: GraphSeries | undefined;
		TTFP: number | undefined;
		FTPConversionTime: number | undefined;
		tierDistribution:
			| {
					free: number;
					paid: number;
					premium: number;
			  }
			| undefined;
		totalCounts: Record<string, number> | undefined;
	};
	range: string;
}

interface CustomBarChartProps {
	data:
		| {
				date: string;
				count?: number | string | undefined;
		  }[]
		| undefined;
}

interface CardProps {
    value: number | string,
    label: string,
    styles?: string,
    children: React.ReactNode,
}

interface ButtonProps {
    onClick: (any) => any,
    content: string,
    styles?: string,
}

interface ChartContainerProps {
    title: string,
    children: React.ReactNode,
    styles?: string,
}
