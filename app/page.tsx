import { fetchCountFromTables } from "@/lib/db";

export default async function Home() {
	const counts = await fetchCountFromTables("users", "websites");

	return (
        <>
            {
                counts 
                ? counts.map(([table, count]) => {
                    return <p key={table}>{`Number of ${table}: ${count}`}</p>;
                })
                : "An unexpected error occured."
            }
        </>
    )
}
