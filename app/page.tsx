import getAnalytics from "@/fetch/getAnalytics";
import DashboardClient from "./components/DashboardClient";

export default async function Dashboard({
	searchParams,
}: {
	searchParams: Promise<{ range?: string }>;
}) {
	const range = (await searchParams).range ?? "1w";
	const analytics = await getAnalytics(range);

	return <DashboardClient data={analytics} range={range} />;
}
