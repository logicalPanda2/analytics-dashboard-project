import { fetchCountFromTables } from "@/lib/db";

export default async function Home() {
    const counts = await fetchCountFromTables("users", "websites");

	return (
        counts.map(([table, count], index) => {
            return <p key={index}>{`Number of ${table}: ${count}`}</p>;
        })
    );
}
