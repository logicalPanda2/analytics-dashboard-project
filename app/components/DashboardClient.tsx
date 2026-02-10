"use client";

import { useRouter, useSearchParams } from "next/navigation";
import CustomBarChart from "./CustomBarChart";
import Card from "./Card";
import Button from "./Button";

export default function DashboardClient({ data, range }: DashboardClientProps) {
	const router = useRouter();
	const params = useSearchParams();

	function setRange(range: string) {
		const newParams = new URLSearchParams(params);
		newParams.set("range", range);

		router.push(`?${newParams.toString()}`, {scroll: false});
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
	const mrrAggregateRange =
		range === "1w" ? "month" : "period";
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
		<main className="p-8 md:pb-8 pb-16 md:relative">
			<h1 className="text-4xl font-semibold">Performance Overview</h1>
			<div className="flex flex-row justify-center gap-4 mt-8 md:mt-0 fixed md:top-9 md:right-9 md:bottom-auto bottom-9 right-9 px-4 py-2 bg-neutral-50 [box-shadow:0_2px_3px_0_gray] rounded-lg">
				<Button onClick={() => setRange("1w")} content="Week" styles={`${range === "1w" ? "bg-blue-600 text-white hover:bg-blue-600/75 focus-visible:outline-0 focus-visible:bg-blue-600/75 active:bg-blue-700" : "bg-neutral-50 hover:bg-neutral-100 focus-visible:outline-0 focus-visible:bg-neutral-200 active:bg-neutral-200"}`} />
				<Button onClick={() => setRange("1m")} content="Month" styles={`${range === "1m" ? "bg-blue-600 text-white hover:bg-blue-600/75 focus-visible:outline-0 focus-visible:bg-blue-600/75 active:bg-blue-700" : "bg-neutral-50 hover:bg-neutral-100 focus-visible:outline-0 focus-visible:bg-neutral-200 active:bg-neutral-200"}`} />
                <Button onClick={() => setRange("3m")} content="3 Months" styles={`${range === "3m" ? "bg-blue-600 text-white hover:bg-blue-600/75 focus-visible:outline-0 focus-visible:bg-blue-600/75 active:bg-blue-700" : "bg-neutral-50 hover:bg-neutral-100 focus-visible:outline-0 focus-visible:bg-neutral-200 active:bg-neutral-200"}`} />
			</div>
            <section className="my-10">
                <header>
                    <h2 className="text-3xl mb-6">Summary</h2>
                </header>
                <div className="flex lg:flex-row flex-col gap-6 mb-8">
                    <Card value={data.totalCounts?.users ?? 0} label={"Total users"} styles={`transition ${newUsers ? "[box-shadow:0_2px_3px_0_gray]" : "[box-shadow:0_1px_1px_0_gray]"}`}>
                        <p> 
                            <span className={`text-xl ${newUsers ? "text-green-600 font-semibold" : "text-black"}`}>
                                {newUsers ? `+${newUsers}` : "No change"}
                            </span>
                            <span className="text-xl">{" "}this period</span>
                        </p>
                    </Card>
                    <Card value={data.totalCounts?.websites ?? 0} label={"Total websites"} styles={`transition ${newWebsites ? "[box-shadow:0_2px_3px_0_gray]" : "[box-shadow:0_1px_1px_0_gray]"}`}>
                        <p> 
                            <span className={`text-xl ${newWebsites ? "text-green-600 font-semibold" : "text-black"}`}>
                                {newWebsites ? `+${newWebsites}` : "No activity"}
                            </span>
                            <span className="text-xl">{" "}this period</span>
                        </p>
                    </Card>
                </div>
                <div className="flex lg:flex-row flex-col gap-6">
                    <Card value={`\$${revenue?.toFixed(2)}`} label={"USD"} styles={`transition ${revenue ? "[box-shadow:0_2px_3px_0_gray]" : "[box-shadow:0_1px_1px_0_gray]"}`}>
                        <p className="text-xl">{revenue ? `Gained this ${mrrAggregateRange}` : `No revenue this ${mrrAggregateRange}`}</p>
                    </Card>
                    <Card value={data.tierDistribution?.paid! + data.tierDistribution?.premium!} label={"Total paid users"} styles={`transition ${newPaidUsers ? "[box-shadow:0_2px_3px_0_gray]" : "[box-shadow:0_1px_1px_0_gray]"}`}>
                        <p> 
                            <span className={`text-xl ${newPaidUsers ? "text-green-600 font-semibold" : "text-black"}`}>
                                {newPaidUsers ? `+${newPaidUsers}` : "No upgrades"}
                            </span>
                            <span className="text-xl">{" "}this period</span>
                        </p>
                    </Card>
                </div>
            </section>
            <section className="my-10">
                <header>
                    <h2 className="text-3xl mb-6">Statistics</h2>
                </header>
                <div className="flex flex-col items-center bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg pb-2 min-h-24 mb-8">
                    <p className="text-2xl my-4 self-start ml-6">New user registration this period</p>
                    {newUsers 
                    ? <CustomBarChart data={userSeries} />
                    : <p className="text-xl mb-4">Nothing to display right now  — check back in soon</p>}
                </div>
                <div className="flex flex-col items-center bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg pb-2 min-h-24 mb-8">
                    <p className="text-2xl my-4 self-start ml-6">Published websites this period</p>
                    {newWebsites 
                    ? <CustomBarChart data={websiteSeries} />
                    : <p className="text-xl mb-4">Nothing to display right now  — check back in soon</p>}
                </div>
                <div className="flex flex-col items-center bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg pb-2 min-h-24 mb-8">
                    <p className="text-2xl my-4 self-start ml-6">MRR this {mrrAggregateRange}</p>
                    {range === "3m"
                    ? revenue 
                        ? <CustomBarChart data={mrrSeries} />
                        : <p className="text-xl mb-4">Nothing to display right now  — check back in soon</p>
                    : <>
                        <p className="text-3xl mb-2 self-start ml-6">${revenue}</p>
                        <p className="text-xl text-neutral-700 self-start ml-6 mb-4">Select the range as 3 months to view history</p>
                    </>}
                </div>
                <div className="flex flex-col items-center bg-neutral-50 [box-shadow:0_2px_3px_0_gray] min-w-2xs max-w-4/5 rounded-lg pb-2 min-h-24 mb-8">
                    <p className="text-2xl my-4 self-start ml-6">Membership upgrades this period</p>
                    {newPaidUsers 
                    ? <CustomBarChart data={paidUserSeries} />
                    : <p className="text-xl mb-4">Nothing to display right now  — check back in soon</p>}
                </div>
            </section>
		</main>
	);
}
