import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const sites = {
  bayern: {
    heading: "Demo für den Landesverband",
    tabs: ["Über den RCDS", "Verband", "Termine", "Presse"],
    activePage: "termine/index.html",
    activeHref: "/termine",
    dropdown: {
      tab: "/verband",
      page: "verband/landesvorstand/index.html",
      items: [
        ["/verband/landesvorstand", "Landesvorstand"],
        ["/verband/hochschulgruppen", "Hochschulgruppen"],
        ["https://www.rcds.de/", "RCDS Bundesverband"],
      ],
    },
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

async function readContent(path) {
  const html = await read(`${path}/index.html`);
  assert.doesNotMatch(html, /<(?:script|astro-island)\b/i);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  assert.ok(main, `Missing page content on ${path}`);
  return main[1].replaceAll("<!-- -->", "");
}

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

test("the demo header submits to its site search index", async () => {
  assert.match(await read("index.html"), /action="\/suche\/"/);
  const search = await read("suche/index.html");
  assert.match(search, /class="rcds-block search-results"/);
  assert.ok(search.includes(expected.heading));
});

test("every page renders the shared header with the site navigation", async () => {
  const html = await read("index.html");
  assert.match(html, /<header class="rcds-header"/);
  assert.match(html, /<img src="\/branding\/rcds-bayern\.svg"/);
  for (const label of expected.tabs) {
    assert.ok(html.includes(`>${label}</a>`), `Missing tab ${label}`);
  }
  const header = html.match(
    /<header class="rcds-header"[\s\S]*?<\/header>/,
  )?.[0];
  assert.ok(header, "Expected the site header");
  assert.ok(
    !/Impressum|Datenschutz/.test(header),
    "Service links belong in the footer",
  );

  const active = await read(expected.activePage);
  const current = [...active.matchAll(/<a[^>]*aria-current="page"[^>]*>/g)];
  assert.equal(current.length, 1);
  assert.ok(current[0][0].includes(`href="${expected.activeHref}"`));
  assert.doesNotMatch(active, /<(?:script|astro-island)\b/i);
});

test("event lists use the selected site's pages in date order", async () => {
  const events = await readContent("termine");
  if (siteId === "tum") {
    assert.match(events, /Aktuell sind keine Termine geplant/);
    assert.doesNotMatch(events, /Hochschulforum|<article/);
    return;
  }
  assert.deepEqual(
    [...events.matchAll(/<a href="([^"]+)"/g)].map(([, href]) => href),
    ["/termine/hochschulforum", "/termine/semesterauftakt"],
  );
  assert.match(events, /17\. April 2027/);
  assert.doesNotMatch(events, /Einladung zum Hochschulforum/);
});

if (siteId === "bayern") {
  test("formatted text, tables, galleries and directory profiles render as HTML", async () => {
    const about = await readContent("ueber-den-rcds");
    assert.match(about, /<strong>Hochschulgruppen<\/strong>/);
    assert.match(about, /<a [^>]*href="\/verband\/hochschulgruppen"/);
    assert.match(about, /<th scope="col">Semester<\/th>/);
    assert.match(about, /<td>Sommersemester<\/td><td>Hochschulforum<\/td>/);
    assert.equal([...about.matchAll(/<figure>/g)].length, 3);
    assert.match(
      about,
      /<a href="\/cards\/campus.webp"[^>]*><img [^>]*alt="[^"]+"/,
    );
    const board = await readContent("verband/landesvorstand");
    assert.match(
      board,
      /<a href="mailto:anna@example.org">anna@example.org<\/a>/,
    );
    assert.match(board, /<strong>Politikwissenschaft<\/strong>/);
  });

  test("articles and events share detail metadata with lists and link to downloads", async () => {
    const press = await readContent("presse");
    const detail = await readContent("presse/hochschulforum");
    assert.match(press, /href="\/presse\/hochschulforum"/);
    for (const html of [press, detail]) assert.match(html, /Presse-Team/);
    assert.match(detail, /<blockquote>.*<\/blockquote>/);
    assert.match(detail, /<cite>Anna Beispiel<\/cite>/);
    const event = await readContent("termine/hochschulforum");
    assert.match(event, /href="\/programm.pdf" download/);
    const file = await readFile(
      new URL("../dist/programm.pdf", import.meta.url),
    );
    assert.ok(event.includes(`(PDF, ${Math.ceil(file.length / 1024)} KB)`));
  });

  test("unlisted pages still display their summary without collection details", async () => {
    const detail = await readContent("presse/hochschulpolitik");
    assert.match(
      detail,
      /<p class="rcds-entry-summary">Wir vertreten studentische Interessen an den Hochschulen\.<\/p>/,
    );
    assert.doesNotMatch(detail, /Presse-Team|Zurück zur Übersicht/);
    assert.doesNotMatch(
      await readContent("presse"),
      /href="\/presse\/hochschulpolitik"/,
    );
  });

  test("the four form presets stay disabled on static pages and isolate event questions", async () => {
    const join = await readContent("mitglied-werden");
    const supporter = await readContent("foerdermitgliedschaft");
    const contact = await readContent("kontakt");
    const events = await readContent("termine");
    const forms = [...events.matchAll(/<form\b[\s\S]*?<\/form>/g)].map(
      ([form]) => form,
    );
    assert.equal(forms.length, 2);
    for (const html of [join, supporter, contact, ...forms]) {
      assert.match(html, /<fieldset disabled/);
      assert.match(html, /name="privacy"/);
      assert.doesNotMatch(html, /<form[^>]* action=/);
    }
    assert.match(join, /name="university"/);
    assert.doesNotMatch(join, /name="iban"/);
    assert.match(supporter, /name="iban"/);
    assert.match(supporter, /name="mandate"/);
    assert.match(contact, /name="message"/);
    assert.match(forms[0], /<option>Gast<\/option>/);
    assert.doesNotMatch(forms[0], /Erstsemester/);
    assert.match(forms[1], /<option>Erstsemester<\/option>/);
    assert.doesNotMatch(forms[1], /<option>Gast<\/option>/);
  });

  test("each link card is one static link around its image, title and action", async () => {
    const html = await read("verband/index.html");
    const cards = [
      ...html.matchAll(
        /<a class="rcds-link-card" href="([^"]+)">([\s\S]*?)<\/a>/g,
      ),
    ];
    assert.deepEqual(
      cards.map(([, href]) => href),
      ["/ueber-den-rcds", "/termine", "https://www.rcds.de/"],
    );
    for (const [, , content] of cards) {
      assert.match(content, /<img [^>]*alt="[^"]+"/);
      assert.match(content, /<h2>[^<]+<\/h2>/);
      assert.match(content, /<span>[^<]+<\/span>/);
    }
    assert.doesNotMatch(html, /<(?:script|astro-island)\b/i);
  });
}

test("dropdown entries render under their tab and mark the current page", async (t) => {
  if (!expected.dropdown) {
    t.skip("The fixture has no dropdown");
    return;
  }
  const { tab, page, items } = expected.dropdown;
  const html = await read(page);
  const item = html.match(
    new RegExp(
      `<div class="rcds-nav-item"><a class="rcds-nav-tab" href="${tab}"([^>]*)>[^<]*</a><div class="rcds-nav-dropdown">([\\s\\S]*?)</div></div>`,
    ),
  );
  assert.ok(item, `Expected a dropdown under ${tab}`);
  assert.match(item[1], /aria-current="true"/);
  const links = [
    ...item[2].matchAll(/<a[^>]*href="([^"]*)"[^>]*>([^<]*)<\/a>/g),
  ];
  assert.deepEqual(
    links.map(([, href, label]) => [href, label]),
    items,
  );
  const current = [...html.matchAll(/<a[^>]*aria-current="page"[^>]*>/g)];
  assert.equal(current.length, 1);
  assert.ok(current[0][0].includes(`href="${items[0][0]}"`));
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
