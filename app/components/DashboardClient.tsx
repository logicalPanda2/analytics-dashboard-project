"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function DashboardClient({ data, range }: DashboardClientProps) {
	const router = useRouter();
	const params = useSearchParams();

	function setRange(range: string) {
		const newParams = new URLSearchParams(params);
		newParams.set("range", range);

		router.push(`?${newParams.toString()}`);
	}

	return (
		<main className="p-8">
            <h1 className="flex flex-col">
                <p className="text-4xl">Performance Overview</p>
                <p className="text-2xl">
                    over the last {
                        range === "1w"
                        ? "week"
                        : range === "1m"
                        ? "month"
                        : "3 months"
                    }
                </p>
            </h1>
            <section className="my-4">
                <header>
                    <h2 className="text-3xl">Summary</h2>
                </header>
            </section>
            <section className="my-4">
                <header>
                    <h2 className="text-3xl">Stats</h2>
                </header>
            </section>
            <button onClick={() => setRange("1w")}>Week</button>
            <button onClick={() => setRange("1m")}>Month</button>
            <button onClick={() => setRange("3m")}>3 months</button>
        </main>
	);
}
