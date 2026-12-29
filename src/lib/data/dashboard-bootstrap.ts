"use server";

import { getDashboardOverviewData } from "./dashboard-metrics";
import { getDashboardCashAnalytics } from "./dashboard-cash-analytics";
import { getExpenseSummary } from "./expenses";
import { getLegacyReferralPayablePaise } from "./referrals";
import type { AdminDateRange } from "@/lib/admin-controls/date-range";
import type { BusinessLine } from "@/types/admin";

/**
 * Batch the dashboard's independent initial reads into one Server Action.
 * This removes multiple browser-to-function round trips while preserving the
 * existing data sources and calculations for each dashboard panel.
 */
export async function getDashboardBootstrapData(
  division: BusinessLine,
  dateRange: AdminDateRange,
) {
  const [overview, cashAnalytics, expenseSummary, legacyReferralPaise] = await Promise.all([
    getDashboardOverviewData(division, dateRange),
    getDashboardCashAnalytics({ division, from: dateRange.from, to: dateRange.to }),
    getExpenseSummary({ division }),
    getLegacyReferralPayablePaise(),
  ]);

  return {
    overview,
    cashAnalytics,
    expensePayablePaise: expenseSummary.payablePaise,
    legacyReferralPaise,
  };
}
