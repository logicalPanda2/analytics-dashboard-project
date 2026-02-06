"use client"

import { useRouter, useSearchParams } from "next/navigation";

export default function DashboardClient() {
    const router = useRouter();
    const params = useSearchParams();

    function setRange(range: string) {
        const newParams = new URLSearchParams(params);
        newParams.set("range", range);

        router.push(`?${newParams.toString()}`);
    }

    return (
        <>
            <button onClick={() => setRange("1w")}>Last week</button>
            <button onClick={() => setRange("1m")}>Last month</button>
            <button onClick={() => setRange("3m")}>3 Months</button>
        </>
    );
}