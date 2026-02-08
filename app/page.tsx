import useAnalytics from "@/hooks/useAnalytics";
import DashboardClient from "./components/DashboardClient";

export default async function Dashboard({
	searchParams,
}: {
	searchParams: Promise<{ range?: string }>;
}) {
	const range = (await searchParams).range ?? "1w";
    const {
        userSeries,
        websiteSeries,
        mrrSeries,
        paidUserSeries,
        TTFP,
        FTPConversionTime,
        tierDistribution,
        totalCounts
    } = await useAnalytics(range);

	return (
		<>
			{userSeries
				? userSeries.map((snapshot) => {
						return (
							<p key={snapshot.from}>
								There are {snapshot.count} new users from{" "}
								{snapshot.from} to {snapshot.to}
							</p>
						);
					})
				: "An unexpected error occured."}
			{websiteSeries
				? websiteSeries.map((snapshot) => {
						return (
							<p key={snapshot.from}>
								There are {snapshot.count} new websites from{" "}
								{snapshot.from} to {snapshot.to}
							</p>
						);
					})
				: "An unexpected error occured."}
			{mrrSeries
				? mrrSeries.map((snapshot) => {
						return (
							<p key={snapshot.from}>
								From {snapshot.from} to {snapshot.to}, a profit
								of ${snapshot.mrr} is gained
							</p>
						);
					})
				: "An unexpected error occured."}
			{paidUserSeries
				? paidUserSeries.map((snapshot) => {
						return (
							<p key={snapshot.from}>
								There are {snapshot.count} new paid members from{" "}
								{snapshot.from} to {snapshot.to}
							</p>
						);
					})
				: "An unexpected error occured."}
			<p>Avg time to first publish: {TTFP} days</p>
			<p>
				Avg conversion time from free to paid membership:{" "}
				{FTPConversionTime} days
			</p>
            <p>There are a total of {totalCounts!.users} users</p>
            <p>There are a total of {totalCounts!.websites} published websites</p>
			{tierDistribution
				? Object.entries(tierDistribution).map(([key, value]) => {
						return (
							<p key={key}>
								{key} membership: {value} members
							</p>
						);
					})
				: "An unexpected error occured."}
			<DashboardClient />
		</>
	);
}
