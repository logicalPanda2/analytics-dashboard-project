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
	}, 0).toPrecision(4);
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
		<main className="p-8 flex flex-col md:relative">
			<h1 className="text-4xl">Performance Overview</h1>
			<div className="flex flex-row justify-center gap-4 mt-8 md:mt-0 absolute md:top-9 md:right-9 md:bottom-auto bottom-9 right-9">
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
		</main>
	);
}
