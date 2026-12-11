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
