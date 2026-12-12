import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const sites = {
  bayern: {
    heading: "Demo für den Landesverband",
    tabs: ["Über den RCDS", "Verband", "Termine", "Presse"],
    activePage: "termine/index.html",
    activeHref: "/termine",
  },
  tum: {
    heading: "Demo für die Hochschulgruppe TUM",
    tabs: ["Start", "Team", "Termine", "RCDS Bayern"],
    activePage: "team/index.html",
    activeHref: "/team",
  },
};

const siteId = process.env.SITE_ID ?? "bayern";
const expected = sites[siteId];

const read = (path) =>
  readFile(new URL(`../dist/${path}`, import.meta.url), "utf8");

test("the selected site includes only its own demo and ships no client scripts", async () => {
  assert.ok(expected, `Unknown fixture: ${siteId}`);

  const html = await read("index.html");
  assert.ok(html.includes(`<h2>${expected.heading}</h2>`));
  assert.match(html, /<p style="white-space:pre-line">[^<]*\n[^<]*<\/p>/);
  for (const [id, { heading }] of Object.entries(sites)) {
    if (id !== siteId) {
      assert.ok(!html.includes(heading), `Unexpected content for ${id}`);
    }
  }
  assert.doesNotMatch(html, /<(?:script|astro-island)\b/i);
});

test("every page renders the shared header with the site navigation", async () => {
  const html = await read("index.html");
  assert.match(html, /<header class="rcds-header"/);
  assert.match(html, /<img src="\/branding\/rcds-bayern\.svg"/);
  for (const label of expected.tabs) {
    assert.ok(html.includes(`>${label}</a>`), `Missing tab ${label}`);
  }
  assert.ok(
    !/Impressum|Datenschutz/.test(html),
    "Service links belong in the footer",
  );

  const active = await read(expected.activePage);
  const current = [...active.matchAll(/<a[^>]*aria-current="page"[^>]*>/g)];
  assert.equal(current.length, 1);
  assert.ok(current[0][0].includes(`href="${expected.activeHref}"`));
  assert.doesNotMatch(active, /<(?:script|astro-island)\b/i);
});
