import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

test("public and admin internship resume uploads share a 2 MiB server limit", () => {
  const limits = read("src/lib/storage/upload-limits.ts");
  assert.match(limits, /MAX_INTERNSHIP_RESUME_BYTES\s*=\s*2\s*\*\s*1024\s*\*\s*1024/);

  for (const route of [
    "src/app/api/public/internships/route.ts",
    "src/app/api/admin/internships/resume/route.ts",
  ]) {
    const source = read(route);
    assert.match(source, /MAX_BYTES\s*=\s*MAX_INTERNSHIP_RESUME_BYTES/);
    assert.match(source, /resume upload exceeds|INTERNSHIP_RESUME_SIZE_ERROR|file\.size > MAX_BYTES/i);
    assert.doesNotMatch(source, /10\s*\*\s*1024\s*\*\s*1024|10 MB/);
  }
});

test("public and admin forms explain and check the 2 MiB limit", () => {
  for (const component of [
    "src/components/public/internship-application-form.tsx",
    "src/app/admin/management/internships/page.tsx",
  ]) {
    const source = read(component);
    assert.match(source, /MAX_INTERNSHIP_RESUME_BYTES/);
    assert.match(source, /2 MB/);
    assert.doesNotMatch(source, /max 10 MB|up to 10 MB/i);
  }
});

test("Supabase storage bucket limit is reduced without changing existing objects", () => {
  const migration = read("supabase/migrations/20261229120000_limit_internship_resumes_to_2mb.sql");
  assert.match(migration, /SET file_size_limit = 2097152/);
  assert.match(migration, /WHERE id = 'internship-resumes'/);
  assert.doesNotMatch(migration, /DELETE FROM storage\.objects|TRUNCATE/i);
});
