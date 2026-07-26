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
  assert.match(html, /\$63,500/);
  assert.match(html, /24/);
  assert.match(html, /href="\/what-we-do"/);
  assert.match(html, /href="\/impact"/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("server-renders the additional site pages", async () => {
  for (const path of [
    "/about",
    "/what-we-do",
    "/impact",
    "/transparency",
    "/languages",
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

test("contact, transparency, story, and language access render accurately", async () => {
  const [contactResponse, transparencyResponse, impactResponse, languageResponse] =
    await Promise.all([
      render("/contact"),
      render("/transparency"),
      render("/impact"),
      render("/languages"),
    ]);
  const [contact, transparency, impact, languages] = await Promise.all([
    contactResponse.text(),
    transparencyResponse.text(),
    impactResponse.text(),
    languageResponse.text(),
  ]);

  assert.match(contact, /Ali Moayed/);
  assert.match(contact, /alimoayed@msn\.com/);
  assert.match(contact, /\(408\) 515-4699/);
  assert.doesNotMatch(contact, /armanmoayed40|gamil\.com/);
  assert.match(transparency, /83-1724909/);
  assert.match(transparency, /Recipient consent/);
  assert.match(transparency, /does not sell applicant information/i);
  assert.match(impact, /Simran B\./);
  assert.doesNotMatch(impact, /Simran Bakhishov/);
  assert.match(languages, /Azərbaycanca/);
  assert.match(languages, /فارسی/);
  assert.match(languages, /Русский/);
  assert.match(languages, /forms\.gle\/jQcQQK9cuYSJDhFs6/);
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
  assert.match(overview, /Individual applications are open/i);
  assert.match(overview, /forms\.gle\/jQcQQK9cuYSJDhFs6/i);
  assert.match(overview, /Application deadlines/i);
  assert.match(recipients, /Every documented award, with names abbreviated/i);
  assert.match(recipients, /Aysel S\./i);
  assert.match(recipients, /Mushvig M\./i);
  assert.doesNotMatch(recipients, /Aysel Samadova/i);
  assert.doesNotMatch(recipients, /Mushvig Mammadov/i);
  assert.match(recipients, /Legal assistance/i);
  assert.match(recipients, /\$2,500/i);
  assert.doesNotMatch(recipients, /Direct assistance/i);
});

test("grant data, retired submission route, and recipient privacy are configured", async () => {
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
  assert.match(routeSource, /status:\s*410/);
  assert.match(routeSource, /applicationUrl/);
  assert.doesNotMatch(routeSource, /GRANT_UPLOADS\.put/);
  assert.match(directorySource, /@\/data\/recipients\.json/);
  assert.equal(recipientRecords.length, 24);
  assert.equal(
    recipientRecords.reduce((total, record) => total + record.totalAmount, 0),
    63500,
  );
  assert.equal(
    recipientRecords.flatMap((record) => record.assistance).length,
    25,
  );
  assert.equal(
    recipientRecords
      .flatMap((record) => record.assistance)
      .filter((award) => award.type === "Legal assistance").length,
    2,
  );

  for (const record of recipientRecords) {
    assert.match(record.displayName, /^[^\s]+\s[A-Z]\.$/);
    assert.equal(Object.hasOwn(record, "recipientName"), false);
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

  assert.doesNotMatch(
    recipientsText,
    /"ssn"|"address"|"phone"|"dateOfBirth"|"immigrationStatus"|"maritalStatus"/i,
  );
  assert.doesNotMatch(recipientsText, /Aysel Samadova|Mushvig Mammadov/i);
});
