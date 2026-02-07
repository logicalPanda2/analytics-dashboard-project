import { fetchCountFromTable, fetchFreeToPaidConversionTime, fetchMRR, fetchPaidMemberCount, fetchTierDistribution, fetchTimeToFirstPublish, parseRange } from "@/lib/db";
import DashboardClient from "./components/DashboardClient";

export default async function Dashboard({ 
    searchParams 
}: {
    searchParams: Promise<{ range?: string}> 
}) {
    const range = (await searchParams).range ?? "1w";
	const users = await fetchCountFromTable(parseRange(range), "users");
    const websites = await fetchCountFromTable(parseRange(range), "websites");
    const mrrSeries = await fetchMRR(parseRange(range === "1w" ? "1m" : range));
    const paidUsers = await fetchPaidMemberCount(parseRange(range));
    const TTFP = await fetchTimeToFirstPublish();
    const FTPConversionTime = await fetchFreeToPaidConversionTime();
    const tierDistribution = await fetchTierDistribution();

	return (
        <>
            {
                users 
                ? users.map((snapshot) => {
                    return <p key={snapshot.from}>There are {snapshot.count} new users from {snapshot.from} to {snapshot.to}</p>;
                })
                : "An unexpected error occured."
            }
            {
                websites 
                ? websites.map((snapshot) => {
                    return <p key={snapshot.from}>There are {snapshot.count} new websites from {snapshot.from} to {snapshot.to}</p>;
                })
                : "An unexpected error occured."
            }
            {
                mrrSeries 
                ? mrrSeries.map((snapshot) => {
                    return <p key={snapshot.from}>From {snapshot.from} to {snapshot.to}, a profit of ${snapshot.mrr} is gained</p>;
                })
                : "An unexpected error occured."
            }
            {
                paidUsers 
                ? paidUsers.map((snapshot) => {
                    return <p key={snapshot.from}>There are {snapshot.count} new paid members from {snapshot.from} to {snapshot.to}</p>;
                })
                : "An unexpected error occured."
            }
            <p>Avg time to first publish: {TTFP} days</p>
            <p>Avg conversion time from free to paid membership: {FTPConversionTime} days</p>
            {
                tierDistribution
                ? Object.entries(tierDistribution).map(([key, value]) => {
                    return <p key={key}>{key} membership: {value} members</p>
                })
                : "An unexpected error occured."
            }
            <DashboardClient />
        </>
    )
}
