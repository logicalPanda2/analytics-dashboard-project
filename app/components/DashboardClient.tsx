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
	const aggregateRange =
		range === "1w" ? "week" : range === "1m" ? "month" : "3 months";
	const mrrAggregateRange =
		range === "1w" || range === "1m" ? "month" : "3 months";
	const userSeries = data.userSeries?.map((u) => ({
		date: u.from.slice(u.from.indexOf("-") + 1, u.from.indexOf(" ")),
		count: u.count,
	}));
	const websiteSeries = data.websiteSeries?.map((w) => ({
		date: w.from.slice(w.from.indexOf("-") + 1, w.from.indexOf(" ")),
		count: w.count,
	}));
	const paidUserSeries = data.paidUserSeries?.map((u) => ({
		date: u.from.slice(u.from.indexOf("-") + 1, u.from.indexOf(" ")),
		count: u.count,
	}));
	const mrrSeries = data.mrrSeries?.map((m) => ({
		date: m.from.slice(m.from.indexOf("-") + 1, m.from.indexOf(" ")),
		count: m.mrr?.toPrecision(4),
	}));

	return (
		<main className="p-8 md:relative">
			<h1 className="text-4xl">Performance Overview</h1>
			<div className="flex flex-row justify-center gap-4 mt-8 md:mt-0 md:absolute fixed md:top-9 md:right-9 md:bottom-auto bottom-9 right-9">
				<button
					onClick={() => setRange("1w")}
					className={`px-3 py-1 [box-shadow:0_1px_2px_0_gray] rounded ${range === "1w" ? "bg-blue-600 text-white hover:bg-blue-600/75 active:bg-blue-700" : "bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200"} transition`}
				>
					Week
				</button>
				<button
					onClick={() => setRange("1m")}
					className={`px-3 py-1 [box-shadow:0_1px_2px_0_gray] rounded ${range === "1m" ? "bg-blue-600 text-white hover:bg-blue-600/75 active:bg-blue-700" : "bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200"} transition`}
				>
					Month
				</button>
				<button
					onClick={() => setRange("3m")}
					className={`px-3 py-1 [box-shadow:0_1px_2px_0_gray] rounded ${range === "3m" ? "bg-blue-600 text-white hover:bg-blue-600/75 active:bg-blue-700" : "bg-neutral-50 hover:bg-neutral-100 active:bg-neutral-200"} transition`}
				>
					3 Months
				</button>
			</div>
            <section className="my-10">
                <header>
                    <h2 className="text-3xl mb-6">Summary</h2>
                </header>
                <div className="flex lg:flex-row flex-col gap-6 mb-6">
                        <div className="p-4 bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg">
                            <p className="text-3xl mb-1">{data.totalCounts?.users}</p>
                            <p className="text-2xl mb-4 text-neutral-700">Total users</p>
                            <p> 
                                <span className={`text-2xl ${newUsers ? "text-green-600 font-semibold" : "text-black"}`}>
                                    {newUsers ? `+${newUsers}` : "No new users"}
                                </span>
                                <span className="text-2xl">{" "}since last {aggregateRange}</span>
                            </p>
                        </div>
                        <div className="p-4 bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg">
                            <p className="text-3xl mb-1">{data.totalCounts?.websites}</p>
                            <p className="text-2xl mb-4 text-neutral-700">Total websites</p>
                            <p> 
                                <span className={`text-2xl ${newWebsites ? "text-green-600 font-semibold" : "text-black"}`}>
                                    {newWebsites ? `+${newWebsites}` : "No new websites"}
                                </span>
                                <span className="text-2xl">{" "}since last {aggregateRange}</span>
                            </p>
                        </div>
                    </div>
                    <div className="flex lg:flex-row flex-col gap-6">
                        <div className="p-4 bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg">
                            <p className="text-3xl mb-1">{data.tierDistribution?.paid! + data.tierDistribution?.premium!}</p>
                            <p className="text-2xl mb-4 text-neutral-700">Total paid users</p>
                            <p> 
                                <span className={`text-2xl ${newPaidUsers ? "text-green-600 font-semibold" : "text-black"}`}>
                                    {newPaidUsers ? `+${newPaidUsers}` : "No new paid users"}
                                </span>
                                <span className="text-2xl">{" "}since last {aggregateRange}</span>
                            </p>
                        </div>
                        <div className="p-4 bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg">
                            <p className="text-3xl mb-1">${revenue?.toPrecision(4)}</p>
                            <p className="text-2xl mb-4 text-neutral-700">USD</p>
                            <p className="text-2xl">Gained in the last {mrrAggregateRange}</p>
                        </div>
                </div>
            </section>
		</main>
	);
}
