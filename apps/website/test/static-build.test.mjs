import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const headings = {
  bayern: "Demo für den Landesverband",
  tum: "Demo für die Hochschulgruppe TUM",
};

test("the selected site includes only its own demo and ships no client scripts", async () => {
  const siteId = process.env.SITE_ID ?? "bayern";
  assert.ok(Object.hasOwn(headings, siteId), `Unknown fixture: ${siteId}`);

  const html = await readFile(
    new URL("../dist/index.html", import.meta.url),
    "utf8",
  );
  assert.ok(html.includes(`<h2>${headings[siteId]}</h2>`));
  assert.match(html, /<p style="white-space:pre-line">[^<]*\n[^<]*<\/p>/);
  for (const [id, heading] of Object.entries(headings)) {
    if (id !== siteId) {
      assert.ok(!html.includes(heading), `Unexpected content for ${id}`);
    }
  }
  assert.doesNotMatch(html, /<(?:script|astro-island)\b/i);
});

test("the shared footer renders the selected site's contact and fixed links", async () => {
  const siteId = process.env.SITE_ID ?? "bayern";
  const html = await readFile(
    new URL("../dist/index.html", import.meta.url),
    "utf8",
  );
  const footer = html.match(
    /<\/main>\s*(<footer\b[^>]*>[\s\S]*?<\/footer>)/,
  )?.[1];
  assert.ok(footer, "Expected the footer outside the page content");

  const links = [
    ...footer.matchAll(
      /href="(\/(?:kontakt|impressum|datenschutz))"[^>]*>([^<]*)<\/a>/g,
    ),
  ];
  assert.deepEqual(
    links.map(([, href, label]) => [href, label]),
    [
      ["/kontakt", "Kontakt"],
      ["/impressum", "Impressum"],
      ["/datenschutz", "Datenschutz"],
    ],
  );

  if (siteId === "bayern") {
    assert.match(footer, />BAYERN<\/span>/);
    assert.match(footer, /Mies-van-der-Rohe-Straße 1<br[^>]*>\s*80807 München/);
    assert.match(
      footer,
      /href="tel:\+49891243280"[^>]*>089 \/ 1243 - 280<\/a>/,
    );
    assert.match(footer, /Telefax: 089 \/ 1243 - 269/);
    assert.match(footer, /href="mailto:info@rcds-bayern\.de"/);
    assert.doesNotMatch(footer, /Musterstadt|example\.invalid/);
  } else {
    assert.match(footer, />TUM<\/span>/);
    assert.match(footer, /Musterstraße 1 \(Beispieladresse\)/);
    assert.match(footer, /href="mailto:kontakt@example\.invalid"/);
    assert.doesNotMatch(
      footer,
      /Mies-van-der-Rohe|rcds-bayern\.de|Telefon:|Telefax:|tel:/,
    );
  }
});
