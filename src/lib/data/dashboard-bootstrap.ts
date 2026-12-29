"use server";

import { getDashboardOverviewData } from "./dashboard-metrics";
import { getDashboardCashAnalytics } from "./dashboard-cash-analytics";
import { getExpenseSummary } from "./expenses";
import { getLegacyReferralPayablePaise } from "./referrals";
import type { AdminDateRange } from "@/lib/admin-controls/date-range";
import type { BusinessLine } from "@/types/admin";

/**
 * Load the core dashboard data first so financial totals and work queues can
 * render without waiting for the larger rolling-cash chart dataset.
 */
export async function getDashboardBootstrapData(
  division: BusinessLine,
  dateRange: AdminDateRange,
) {
  const overview = await getDashboardOverviewData(division, dateRange);

  return { overview };
}

/** Load the chart and secondary payable summaries after the main dashboard is usable. */
export async function getDashboardSecondaryData(
  division: BusinessLine,
  dateRange: AdminDateRange,
) {
  const [cashAnalytics, expenseSummary, legacyReferralPaise] = await Promise.all([
    getDashboardCashAnalytics({ division, from: dateRange.from, to: dateRange.to }),
    getExpenseSummary({ division }),
    getLegacyReferralPayablePaise(),
  ]);

  return {
    cashAnalytics,
    expensePayablePaise: expenseSummary.payablePaise,
    legacyReferralPaise,
  };
}
