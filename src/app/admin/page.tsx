import { AdminDashboardClient } from "./dashboard-client";
import { getDashboardBootstrapData, getDashboardSecondaryData } from "@/lib/data/dashboard-bootstrap";
import { normalizeAdminDateRange } from "@/lib/admin-controls/date-range";
import type { BusinessLine } from "@/types/admin";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let initialOverview: Awaited<ReturnType<typeof getDashboardBootstrapData>>["overview"] | null = null;
  let initialSecondary: Awaited<ReturnType<typeof getDashboardSecondaryData>> | null = null;
  let initialError: string | undefined;

  const dateRange = normalizeAdminDateRange("THIS_MONTH", new Date());
  const [overviewResult, secondaryResult] = await Promise.allSettled([
    getDashboardBootstrapData("COMBINED" satisfies BusinessLine, dateRange),
    getDashboardSecondaryData("COMBINED", dateRange),
  ]);

  if (overviewResult.status === "fulfilled") initialOverview = overviewResult.value.overview;
  else initialError = "Dashboard data could not be loaded. Use Refresh to try again.";

  if (secondaryResult.status === "fulfilled") initialSecondary = secondaryResult.value;
  else initialError ||= "Some dashboard summaries could not be loaded. Use Refresh to try again.";

  return <AdminDashboardClient initialOverview={initialOverview} initialSecondary={initialSecondary} initialError={initialError} />;
}
