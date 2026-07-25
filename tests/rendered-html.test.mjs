import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the finished foundation home page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /A stronger beginning starts with belonging/);
  assert.match(html, /Moayed Family Foundation/);
  assert.match(html, /href="\/what-we-do"/);
  assert.match(html, /href="\/impact"/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("server-renders the additional site pages", async () => {
  for (const path of [
    "/about",
    "/what-we-do",
    "/impact",
    "/grants",
    "/grants/eligibility",
    "/grants/apply",
    "/grants/apply/confirmation",
    "/grants/recipients",
    "/get-involved",
    "/contact",
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
  }
});

test("starter preview code and dependency are removed", async () => {
  const [page, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});

test("grant experience renders its key public paths and notices", async () => {
  const [overviewResponse, recipientsResponse] = await Promise.all([
    render("/grants"),
    render("/grants/recipients"),
  ]);
  const [overview, recipients] = await Promise.all([
    overviewResponse.text(),
    recipientsResponse.text(),
  ]);

  assert.match(overview, /Start application/i);
  assert.match(overview, /Grant cycle in development/i);
  assert.match(overview, /Application deadlines/i);
  assert.match(recipients, /Individual recipients are intentionally anonymized/i);
  assert.match(recipients, /Direct assistance recipients \(names withheld\)/i);
});

test("grant data and private submission services are configured separately", async () => {
  const [hostingText, routeSource, directorySource, recipientsText] =
    await Promise.all([
      readFile(new URL("../.openai/hosting.json", import.meta.url), "utf8"),
      readFile(
        new URL("../app/api/grant-inquiries/route.ts", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL(
          "../app/grants/components/RecipientDirectory.tsx",
          import.meta.url,
        ),
        "utf8",
      ),
      readFile(new URL("../data/recipients.json", import.meta.url), "utf8"),
    ]);

  const hosting = JSON.parse(hostingText);
  const recipientRecords = JSON.parse(recipientsText);
  assert.equal(hosting.d1, "DB");
  assert.equal(hosting.r2, "GRANT_UPLOADS");
  assert.match(routeSource, /GRANT_UPLOADS\.put/);
  assert.match(routeSource, /submission_rate_limits/);
  assert.match(routeSource, /faxNumber/);
  assert.match(directorySource, /@\/data\/recipients\.json/);
  assert.ok(recipientRecords.length > 0);

  for (const record of recipientRecords) {
    for (const sensitiveField of [
      "ssn",
      "address",
      "phone",
      "dateOfBirth",
      "immigrationStatus",
      "maritalStatus",
    ]) {
      assert.equal(
        Object.hasOwn(record, sensitiveField),
        false,
        `public recipient data must omit ${sensitiveField}`,
      );
    }
  }
});
