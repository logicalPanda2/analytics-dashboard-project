import { fetchCountFromTables } from "@/lib/db";
import DashboardClient from "./components/DashboardClient";

export default async function Dashboard({ 
    searchParams 
}: {
    searchParams: Promise<{ range?: string}> 
}) {
	const counts = await fetchCountFromTables("users", "websites");
    const { range } = await searchParams ?? "1w";

	return (
        <>
            {
                counts 
                ? counts.map(([table, count]) => {
                    return <p key={table}>{`Number of ${table}: ${count}`}</p>;
                })
                : "An unexpected error occured."
            }
            <DashboardClient />
        </>
    )
}
