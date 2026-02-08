import {
	fetchCountFromTable,
	fetchFreeToPaidConversionTime,
	fetchMRR,
	fetchPaidMemberCount,
	fetchTierDistribution,
	fetchTimeToFirstPublish,
	fetchTotalCountFromTables,
	parseRange,
} from "@/lib/db";

export default async function useAnalytics(range: string) {
    const parsedRange = parseRange(range);
    const mrrRange = range === "1w" ? parseRange("1m") : parsedRange;

    const userSeries = await fetchCountFromTable(parsedRange, "users");
	const websiteSeries = await fetchCountFromTable(parsedRange, "websites");
	const mrrSeries = await fetchMRR(mrrRange);
	const paidUserSeries = await fetchPaidMemberCount(parsedRange);
	const TTFP = await fetchTimeToFirstPublish();
	const FTPConversionTime = await fetchFreeToPaidConversionTime();
	const tierDistribution = await fetchTierDistribution();
    const totalCounts = await fetchTotalCountFromTables("users", "websites");

    return {
        userSeries,
        websiteSeries,
        mrrSeries,
        paidUserSeries,
        TTFP,
        FTPConversionTime,
        tierDistribution,
        totalCounts
    }
}