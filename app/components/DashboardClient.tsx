"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function DashboardClient({ data, range }: DashboardClientProps) {
	const router = useRouter();
	const params = useSearchParams();

	function setRange(range: string) {
		const newParams = new URLSearchParams(params);
		newParams.set("range", range);

		router.push(`?${newParams.toString()}`);
	}

    const newUsers = data.userSeries?.reduce((accumulator, u) => {
        return accumulator + (u.count ?? 0);
    }, 0);
    const newPaidUsers = data.paidUserSeries?.reduce((accumulator, u) => {
        return accumulator + (u.count ?? 0);
    }, 0);
    const newWebsites = data.websiteSeries?.reduce((accumulator, w) => {
        return accumulator + (w.count ?? 0);
    }, 0);
    const revenue = data.mrrSeries?.reduce((accumulator, m) => {
        return accumulator + (m.mrr ?? 0);
    }, 0);
    const aggregateRange = range === "1w" 
        ? "week"
        : range === "1m"
            ? "month"
            : "3 months";
    const mrrAggregateRange = range === "1w" || range === "1m"
        ? "month"
        : "3 months";
    const userSeries = data.userSeries?.map(u => ({
        date: u.from.slice(u.from.indexOf("-") + 1, u.from.indexOf(" ")),
        newUsers: u.count
    }));

	return (
		<main className="p-8 flex flex-col md:relative">
            <h1 className="text-4xl">Performance Overview</h1>
            <div className="flex flex-row gap-4 mt-8 md:mt-0 md:absolute md:top-9 md:right-9">
                <button onClick={() => setRange("1w")} className="px-3 py-1 border border-solid border-neutral-700 rounded hover:bg-neutral-100 active:bg-neutral-200">Week</button>
                <button onClick={() => setRange("1m")} className="px-3 py-1 border border-solid border-neutral-700 rounded hover:bg-neutral-100 active:bg-neutral-200">Month</button>
                <button onClick={() => setRange("3m")} className="px-3 py-1 border border-solid border-neutral-700 rounded hover:bg-neutral-100 active:bg-neutral-200">3 Months</button>
            </div>
            <div className="flex md:flex-row flex-col grow mt-8 gap-6">
                <section className="md:w-1/2">
                    <header>
                        <h2 className="text-3xl mb-4">Summary</h2>
                    </header>
                    <p className="text-xl mb-1">
                        Over the last {aggregateRange}:
                    </p>
                    <p className="mb-1">There have been {newUsers} new users, with {newPaidUsers} having a paid membership.</p>
                    <p className="mb-4">Alongside that, {newWebsites} new websites have been published.</p>
                    <p className="text-xl mb-1">There are now a total of:</p>
                    <p className="mb-1">{data.totalCounts?.users} users,</p>
                    <p className="mb-1">{data.tierDistribution?.paid! + data.tierDistribution?.premium!} paid users, and</p>
                    <p className="mb-4">{data.totalCounts?.websites} websites published.</p>
                    <p className="text-xl mb-4">${revenue} have been made over the last {mrrAggregateRange}.</p>
                    <p className="text-xl mb-1">A new user, on average:</p>
                    <p className="mb-1">will publish a website in {data.TTFP} days, and</p>
                    <p className="mb-1">will purchase a paid membership in {data.FTPConversionTime} days.</p>
                </section>
                <section className="md:w-1/2">
                    <header>
                        <h2 className="text-3xl mb-4">Statistics</h2>
                    </header>
                    <p className="text-xl mb-2">New users</p>
                    <ResponsiveContainer width="40%" height={200}>
                        <BarChart data={userSeries}>
                            <XAxis 
                                dataKey="date" 
                                axisLine={{stroke: "#000000"}}
                                tickLine={false}
                                tick={{fill: "#000000"}}
                                padding={{left: 0, right: 0}}
                            />
                            <YAxis 
                                allowDecimals={false} 
                                axisLine={{stroke: "#000000"}}
                                tickLine={false}
                                tick={{fill: "#000000"}}
                                width={20}
                            />
                            <Bar 
                                dataKey="newUsers" 
                                radius={[4, 4, 0, 0]} 
                                fill="#2d82e3"
                                activeBar={{fill: "#0f5eb8"}}
                            />
                            <Tooltip 
                                cursor={false}
                                contentStyle={{
                                    border: "1px solid gray",
                                    borderRadius: "4px",
                                }}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </section>
            </div>
        </main>
	);
}
