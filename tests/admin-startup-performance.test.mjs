import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("admin navigation does not prefetch the entire authenticated workspace", () => {
  const sidebar = read("src/components/admin/admin-sidebar.tsx");
  assert.match(sidebar, /href=\{item\.href\}\s+prefetch=\{false\}/);
  assert.match(sidebar, /href="\/admin" prefetch=\{false\}/);
});

test("dashboard startup uses one batched action and a light referral total", () => {
  const page = read("src/app/admin/page.tsx");
  const bootstrap = read("src/lib/data/dashboard-bootstrap.ts");
  const metrics = read("src/lib/data/dashboard-metrics.ts");
  const overview = metrics.slice(metrics.indexOf("export async function getDashboardOverviewData"), metrics.indexOf("export async function getFinancialReportsData"));

  assert.match(page, /await getDashboardBootstrapData\(/);
  assert.match(bootstrap, /Promise\.all\(/);
  assert.match(bootstrap, /getLegacyReferralPayablePaise\(/);
  assert.equal((metrics.match(/getInvoicesForExport\(/g) || []).length, 1);
  assert.match(metrics, /getWorkerPayrollSummaries\(division, payrollLedgerPromise\)/);
  assert.doesNotMatch(overview, /getCalendarEvents\(|getLeads\(|getAuditLogs\(|getAdvanceOrders\(/);
  assert.match(overview, /financialMetrics: financialSummary/);
});

test("dashboard renders core records before loading the rolling cash chart", () => {
  const page = read("src/app/admin/dashboard-client.tsx");
  const bootstrap = read("src/lib/data/dashboard-bootstrap.ts");

  assert.match(bootstrap, /export async function getDashboardSecondaryData/);
  assert.match(page, /setLoading\(false\);\s+try\s*\{\s*const secondary = await getDashboardSecondaryData/);
  assert.match(page, /setCashAnalytics\(secondary\.cashAnalytics\)/);
});

test("dashboard page links do not start speculative protected page requests", () => {
  const page = read("src/app/admin/dashboard-client.tsx");
  const linkOpenings = [...page.matchAll(/<Link\b[^>]*>/g)].map(([opening]) => opening);
  assert.ok(linkOpenings.length > 0);
  assert.ok(linkOpenings.every((opening) => /prefetch=\{false\}/.test(opening)));
});

test("dashboard embeds its first financial summary in the server response", () => {
  const page = read("src/app/admin/page.tsx");
  assert.match(page, /await getDashboardBootstrapData\("COMBINED"/);
  assert.match(page, /<AdminDashboardClient initialOverview=\{initialOverview\}/);
});

test("invoice reference lookups are batched and related row reads run concurrently", () => {
  const page = read("src/app/admin/finance/invoices/invoice-workspace-client.tsx");
  const workspace = read("src/lib/data/invoice-workspace.ts");
  const invoices = read("src/lib/data/invoices.ts");

  assert.match(page, /getInvoiceReferenceData\(\)/);
  assert.match(workspace, /Promise\.all\(/);
  assert.match(invoices, /const \[customerResult, itemRows\] = await Promise\.all\(/);
});

test("invoice page embeds its first record set in the server response", () => {
  const page = read("src/app/admin/finance/invoices/page.tsx");
  const client = read("src/app/admin/finance/invoices/invoice-workspace-client.tsx");

  assert.match(page, /await getInvoicePage\(/);
  assert.match(page, /<InvoiceWorkspaceClient initialData=\{initialData\}/);
  assert.match(client, /useState<InvoiceEntity\[]>\(initialData\.invoices\)/);
  assert.match(client, /if \(skipInitialListLoad\.current\)/);
});

test("middleware refreshes sessions while the server layout owns the admin role check", () => {
  const middleware = read("src/middleware.ts");
  const layout = read("src/app/admin/layout.tsx");

  assert.match(middleware, /supabase\.auth\.getSession\(\)/);
  assert.doesNotMatch(middleware, /supabase\.auth\.getUser\(\)|admin_profiles/);
  assert.match(middleware, /x-cenexa-admin-path/);
  assert.match(middleware, /pathname === "\/admin\/login" \|\| pathname === "\/admin\/reset-password"/);
  assert.match(layout, /await getAdminSession\(\)/);
  assert.match(layout, /isAuthenticationScreen/);
  assert.match(layout, /if \(!session\) redirect\("\/admin\/login"\)/);
});
