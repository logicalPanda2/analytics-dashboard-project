import useAnalytics from "@/hooks/useAnalytics";
import DashboardClient from "./components/DashboardClient";

export default async function Dashboard({
	searchParams,
}: {
	searchParams: Promise<{ range?: string }>;
}) {
	const range = (await searchParams).range ?? "1w";
    const analytics = await useAnalytics(range);

	return (		
		<DashboardClient data={analytics} range={range}/>
	);
}
