"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function DashboardClient({ data }: DashboardClientProps) {
	const router = useRouter();
	const params = useSearchParams();

	function setRange(range: string) {
		const newParams = new URLSearchParams(params);
		newParams.set("range", range);

		router.push(`?${newParams.toString()}`);
	}

	return (
		<>
			{data.userSeries
				? data.userSeries.map((dataPoint) => {
						return (
							<p key={dataPoint.from}>
								There are {dataPoint.count} new users from{" "}
								{dataPoint.from} to {dataPoint.to}
							</p>
						);
					})
				: "An unexpected error occured."}
			{data.websiteSeries
				? data.websiteSeries.map((dataPoint) => {
						return (
							<p key={dataPoint.from}>
								There are {dataPoint.count} new websites from{" "}
								{dataPoint.from} to {dataPoint.to}
							</p>
						);
					})
				: "An unexpected error occured."}
			{data.mrrSeries
				? data.mrrSeries.map((dataPoint) => {
						return (
							<p key={dataPoint.from}>
								From {dataPoint.from} to {dataPoint.to}, a profit
								of ${dataPoint.mrr} is gained
							</p>
						);
					})
				: "An unexpected error occured."}
			{data.paidUserSeries
				? data.paidUserSeries.map((dataPoint) => {
						return (
							<p key={dataPoint.from}>
								There are {dataPoint.count} new paid members from{" "}
								{dataPoint.from} to {dataPoint.to}
							</p>
						);
					})
				: "An unexpected error occured."}
			<p>Avg time to first publish: {data.TTFP} days</p>
			<p>
				Avg conversion time from free to paid membership:{" "}
				{data.FTPConversionTime} days
			</p>
            <p>There are a total of {data.totalCounts!.users} users</p>
            <p>There are a total of {data.totalCounts!.websites} published websites</p>
			{data.tierDistribution
				? Object.entries(data.tierDistribution).map(([key, value]) => {
						return (
							<p key={key}>
								{key} membership: {value} members
							</p>
						);
					})
				: "An unexpected error occured."}
			<button onClick={() => setRange("1w")}>Last week</button>
			<button onClick={() => setRange("1m")}>Last month</button>
			<button onClick={() => setRange("3m")}>3 Months</button>
		</>
	);
}
