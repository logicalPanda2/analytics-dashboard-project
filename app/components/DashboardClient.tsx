"use client";

import { useRouter, useSearchParams } from "next/navigation";
import CustomBarChart from "./CustomBarChart";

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
        count: u.count
    }));
    const websiteSeries = data.websiteSeries?.map(w => ({
        date: w.from.slice(w.from.indexOf("-") + 1, w.from.indexOf(" ")),
        count: w.count
    }));
    const paidUserSeries = data.paidUserSeries?.map(u => ({
        date: u.from.slice(u.from.indexOf("-") + 1, u.from.indexOf(" ")),
        count: u.count
    }));
    const mrrSeries = data.mrrSeries?.map(m => ({
        date: m.from.slice(m.from.indexOf("-") + 1, m.from.indexOf(" ")),
        count: m.mrr?.toPrecision(4),
    }));

	return (
		<main className="p-8 flex flex-col md:relative">
            <h1 className="text-4xl">Performance Overview</h1>
            <div className="flex flex-row gap-4 mt-8 md:mt-0 md:absolute md:top-9 md:right-9">
                <button 
                    onClick={() => setRange("1w")} 
                    className={`px-3 py-1 border border-solid border-neutral-700 rounded ${range === "1w" ? "bg-blue-600 text-white hover:bg-blue-600/75 active:bg-blue-700" : "bg-white hover:bg-neutral-100 active:bg-neutral-200"}`}
                >
                        Week
                </button>
                <button 
                    onClick={() => setRange("1m")} 
                    className={`px-3 py-1 border border-solid border-neutral-700 rounded ${range === "1m" ? "bg-blue-600 text-white hover:bg-blue-600/75 active:bg-blue-700" : "bg-white hover:bg-neutral-100 active:bg-neutral-200"}`}
                >
                    Month
                </button>
                <button 
                    onClick={() => setRange("3m")} 
                    className={`px-3 py-1 border border-solid border-neutral-700 rounded ${range === "3m" ? "bg-blue-600 text-white hover:bg-blue-600/75 active:bg-blue-700" : "bg-white hover:bg-neutral-100 active:bg-neutral-200"}`}
                >
                    3 Months
                </button>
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
                <section className="md:w-1/2 flex flex-col">
                    <header>
                        <h2 className="text-3xl mb-4">Statistics</h2>
                    </header>
                    <div className="w-full flex md:flex-row flex-col gap-4 mb-4">
                        <div className="md:w-1/2">
                            <p className="text-xl mb-2">New users</p>
                            {newUsers 
                                ? <CustomBarChart data={userSeries} />
                                : "There are no new users."}
                        </div>
                        <div className="md:w-1/2">
                            <p className="text-xl mb-2">New websites</p>
                            {newWebsites 
                                ? <CustomBarChart data={websiteSeries} />
                                : "There are no new published websites."}
                        </div>
                    </div>
                    <div className="w-full flex md:flex-row flex-col gap-4">
                        <div className="md:w-1/2">
                            <p className="text-xl mb-2">New paid users</p>
                            {newPaidUsers
                                ? <CustomBarChart data={paidUserSeries} />
                                : "There are no new paid users."}
                        </div>
                        <div className="md:w-1/2">
                            <p className="text-xl mb-2">MRR over the last {mrrAggregateRange}</p>
                            {mrrAggregateRange === "3 months" 
                                ? <CustomBarChart data={mrrSeries} />
                                : <p className="text-3xl my-4">${revenue}</p>}
                        </div>
                    </div>
                </section>
            </div>
        </main>
	);
}
