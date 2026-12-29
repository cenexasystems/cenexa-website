const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const read = (path) => fs.readFileSync(path, "utf8");

test("worker login and worker portal routes are retired", () => {
  const portal = read("src/app/worker/page.tsx");
  const login = read("src/app/worker/login/page.tsx");
  const workers = read("src/app/admin/management/workers/page.tsx");
  assert.match(portal, /redirect\("\/"\)/);
  assert.match(login, /redirect\("\/"\)/);
  assert.doesNotMatch(workers, /WorkerAccountsPanel|Create Worker Login|Open Worker Portal/);
  assert.throws(() => read("src/components/admin/workers/worker-accounts-panel.tsx"));
});

test("public navigation does not expose a worker login route", () => {
  const header = read("src/components/cenexa-header.tsx");
  assert.doesNotMatch(header, /Worker Login|\/worker\/login/);
});

test("Ownership module is removed from navigation and redirects old links", () => {
  const sidebar = read("src/components/admin/admin-sidebar.tsx");
  const ownership = read("src/app/admin/management/ownership/page.tsx");
  assert.doesNotMatch(sidebar, /href: "\/admin\/management\/ownership"/);
  assert.match(ownership, /redirect\("\/admin"\)/);
});
