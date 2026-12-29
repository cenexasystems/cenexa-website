import { AdminDashboardClient } from "./dashboard-client";
import { getDashboardBootstrapData } from "@/lib/data/dashboard-bootstrap";
import { normalizeAdminDateRange } from "@/lib/admin-controls/date-range";
import type { BusinessLine } from "@/types/admin";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let initialOverview: Awaited<ReturnType<typeof getDashboardBootstrapData>>["overview"] | null = null;
  let initialError: string | undefined;

  try {
    const dateRange = normalizeAdminDateRange("THIS_MONTH", new Date());
    const result = await getDashboardBootstrapData("COMBINED" satisfies BusinessLine, dateRange);
    initialOverview = result.overview;
  } catch {
    initialError = "Dashboard data could not be loaded. Use Refresh to try again.";
  }

  return <AdminDashboardClient initialOverview={initialOverview} initialError={initialError} />;
}
