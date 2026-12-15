import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";
import { domains } from "../../../sites/domains.ts";
import { findMissingPageLink, navigation } from "../../../sites/snapshot.ts";

const siteId = process.env.SITE_ID ?? "bayern";
const domain = domains[siteId];
assert.ok(domain, "Missing domain for " + siteId);
const root = new URL(
  process.env.NETWORK_BUILD === "true"
    ? "../../../dist/" + domain + "/"
    : "../dist/",
  import.meta.url,
);
const files = (await readdir(root, { recursive: true })).filter((p) =>
  p.endsWith("index.html"),
);
const read = (file) => readFile(new URL(file, root), "utf8");
const home = await read("index.html");

test("each site owns its root and chapter identity", () => {
  assert.equal(new Set(Object.values(domains)).size, 13);
  assert.ok(home.includes('href="https://' + domain + '/"'));
  const logo = siteId === "bayern" ? "rcds-bayern" : siteId;
  assert.ok(home.includes("/branding/" + logo + ".svg"));
  assert.match(
    home,
    /class="rcds-hero">[\s\S]*?src="\/\w+\/start-1.webp"[\s\S]*?class="rcds-header__bar"/,
  );
  assert.doesNotMatch(home, /\/standorte\//);
  assert.doesNotMatch(home, /rcds-hero__panel/);
  for (const page of ["kontakt", "impressum", "datenschutz", "suche"]) {
    assert.ok(files.includes(page + "/index.html"));
  }
  assert.ok(home.includes('action="/suche/"'));
  assert.doesNotMatch(
    home,
    /Beispielwebsite|Entwicklungsbeispiel|Musterstadt|example\.invalid/,
  );
});

test("the footer owns the service links on home and interior pages", async () => {
  const links = ["/kontakt", "/impressum", "/datenschutz"];
  if (siteId !== "bayern") links.push("https://" + domains.bayern + "/");
  if (siteId === "regensburg") links.push("/meta/gewinnspiele");

  for (const html of [home, await read("impressum/index.html")]) {
    const header = html.split("</header>")[0];
    assert.doesNotMatch(header, /aria-label="Service"|rcds-mobile-service/);
    const logoStrip = header.split('class="rcds-header__bar"')[0];
    assert.doesNotMatch(logoStrip, /href="\/(impressum|datenschutz|kontakt)"/);
    const footer = html.split("<footer")[1];
    for (const path of links)
      assert.ok(footer.includes(`href="${path}"`), path);
  }
});

test("the shared footer is sky-blue and the page chrome uses the content rails", async () => {
  assert.match(home, /<footer class="site-footer"/);
  const css = [
    ...Array.from(
      home.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g),
      ([, text]) => text,
    ),
    ...(await Promise.all(
      Array.from(
        home.matchAll(/<link rel="stylesheet" href="\/([^"]+)"/g),
        ([, href]) => read(href),
      ),
    )),
  ].join("\n");
  assert.match(
    css,
    /\.site-footer(?:\[[^\]]+\])?\s*\{[^}]*\bbackground:\s*var\(--sky\)\s*[;}]/,
  );
  const styles = css.replace(/\[data-astro-cid-[\w-]+\]/g, "");
  for (const selector of [
    "rcds-main",
    "rcds-header__container",
    "footer-grid",
  ]) {
    assert.match(
      styles,
      new RegExp(
        `\\.${selector}\\s*\\{[^}]*\\bwidth:\\s*var\\(--rcds-site-content-width\\b`,
      ),
    );
  }
  assert.match(
    styles,
    /\.rcds-header__search-wrap\s*\{[^}]*\bright:\s*0(?:px)?\s*[;}]/,
  );
  assert.match(
    styles,
    /\.contact-card::?before\s*\{[^}]*\bclip-path:\s*polygon\(0(?:px)?\s+0(?:px)?,/,
  );
  assert.match(
    styles,
    /\.contact-card\s*\{[^}]*\bpadding-inline:\s*min\(var\(--contact-padding\),\s*20%\)/,
  );
  assert.match(
    styles,
    /\.footer-nav a::?before\s*\{[^}]*\btransform-origin:\s*(?:right bottom|100% 100%)\s*[;}]/,
  );
  assert.match(
    styles,
    /\.footer-nav ul\s*\{[^}]*\bmargin-inline-start:\s*auto\s*[;}]/,
  );
});

test("every local link, navigation target and asset resolves inside the selected build", async () => {
  const links = new Map();
  for (const file of files) {
    const html = await read(file);
    const path = file.slice(0, -"index.html".length);
    assert.ok(
      html.includes(
        'href="https://' + domain + "/" + path + '" rel="canonical"',
      ) ||
        html.includes(
          'rel="canonical" href="https://' + domain + "/" + path + '"',
        ),
      file,
    );
    assert.match(html, /<main[^>]*>\s*<h1>[^<]+<\/h1>/);
    assert.doesNotMatch(
      html,
      /<astro-island|http-equiv="refresh"|\/tu-muenchen\//i,
    );
    if (file !== "suche/index.html")
      assert.doesNotMatch(html, /<script\b/i, file);
    const currentPath = "/" + path.replace(/\/$/, "");
    for (const [link, href] of html.matchAll(
      /<a class="rcds-nav-(?:tab|dropdown__link)" href="([^"]+)"[^>]*>/g,
    )) {
      if ((href.replace(/\/+$/, "") || "/") === currentPath) {
        assert.match(link, /aria-current="page"/, file);
      }
    }
    assert.doesNotMatch(html, /<a class="rcds-link-card"(?![^>]* href=)/, file);
    const destinations = [];
    for (const [, target] of html.matchAll(
      /(?:href|src|action)="(\/[^"]*)"/g,
    )) {
      const local = new URL(target, "https://" + domain);
      assert.equal(local.hostname, domain);
      const dest = local.pathname.slice(1).replace(/\/$/, "");
      const output = dest ? dest + "/index.html" : "index.html";
      if (files.includes(output)) destinations.push(output);
      else
        assert.ok(
          dest.includes(".") && existsSync(new URL(dest, root)),
          file + " links to " + target,
        );
    }
    links.set(file, destinations);
    for (const [form] of html.matchAll(/<main[^>]*>[\s\S]*?<\/main>/g)) {
      const count = form.match(/<form\b/g)?.length ?? 0;
      assert.equal(form.match(/<fieldset disabled/g)?.length ?? 0, count, file);
    }
  }
  // The configured menu must reach all pages without search. Published menus
  // may intentionally leave sections accessible only from the search index.
  const reachable = new Set(["index.html"]);
  for (const file of reachable) {
    if (file === "suche/index.html" && !process.env.RCDS_API_URL) continue;
    for (const target of links.get(file)) reachable.add(target);
  }
  assert.deepEqual(
    files.filter((file) => !reachable.has(file)),
    [],
  );
});

if (siteId !== "bayern") {
  test("the chapter invitation and contact links precede a single contact form preview", async () => {
    const contact = await read("kontakt/index.html");
    const main = contact.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
    assert.ok(main);
    const [intro, form] = main.split('<section class="rcds-block rcds-form">');
    assert.match(intro, /<p>[\s\S]*?<a [^>]*href="(?:mailto:|https:\/\/)/);
    assert.ok(form);
    assert.match(form, /<h2>Kontaktformular<\/h2>[\s\S]*?<fieldset disabled/);
    assert.equal(
      contact.match(/<form aria-label="Kontaktformular"/g)?.length,
      1,
    );
  });
}

if (siteId === "bayreuth") {
  test("the homepage links to the chapter's own press releases", () => {
    assert.match(
      home,
      /<main\b[\s\S]*?href="\/presse"[^>]*>Pressemitteilungen<\/a>/,
    );
  });

  test("the election posters keep their proportions and the membership banner opens the application", async () => {
    const election = await read("hochschulwahl/index.html");
    assert.match(election, /rcds-images--posters/);
    assert.equal(
      election.match(/<img src="\/bayreuth\/hochschulwahl-/g)?.length,
      4,
    );
    assert.match(
      await read("mitmachen/index.html"),
      /<a href="\/mitmachen\/mitgliedsformular"[^>]*><img src="\/bayreuth\/mitmachen-1.webp"/,
    );
  });
}

if (siteId === "passau") {
  test("Winterball pairs the schedule with its history and the FAQ with the photo gallery", async () => {
    const html = await read("winterball/index.html");
    const [, program, gallery] = html.split('class="rcds-block rcds-columns"');
    assert.match(
      program,
      /<h2>Ablaufplan<\/h2>[\s\S]*<h2>Die Geschichte des Winterballs<\/h2>/,
    );
    assert.match(
      gallery,
      /<h2>FAQ<\/h2>[\s\S]*<h2>Bildergalerie<\/h2>[\s\S]*<img src="\/passau\/winterball-2.webp"/,
    );
    assert.match(await read("suche/index.html"), /Anlegestelle A12/);
  });
}

if (siteId === "bayern") {
  test("Freunde und Förderer places the complete letter next to the portrait above the contact and form", async () => {
    const html = await read("freunde-und-f/index.html");
    assert.match(
      html,
      /<h1>Freunde und Förderer<\/h1>[\s\S]*?Der Jahresbeitrag beträgt 25 Euro\./,
    );
    const letter = html.match(
      /<section class="rcds-block rcds-text rcds-text--justify rcds-text--illustrated">([\s\S]*?)<\/section>/,
    );
    assert.ok(letter);
    assert.match(
      letter[1],
      /class="rcds-text__copy"><h2>Vorstand des Fördervereins<\/h2>[\s\S]*?<p>Liebe Freunde,<\/p><p>der RCDS war für mich der Einstieg[\s\S]*?Dafür will sich der Ehemaligenverein einsetzen!<\/p><p>Herzlich Euer<\/p><p>Marcel<\/p><p><em>Vorsitzender des Fördervereins<\/em><\/p>/,
    );
    assert.match(
      letter[1],
      /class="rcds-text__illustration">[\s\S]*?<img src="\/bayern\/freunde-und-f-1\.webp" alt="Marcel, Vorsitzender des Fördervereins"/,
    );
    const belowLetter = html.slice(letter.index + letter[0].length);
    assert.match(
      belowLetter,
      /Bei Anfragen an den Förderverein könnt Ihr uns gerne eine <a [^>]*href="mailto:forderverein@rcds-bayern\.de"[^>]*>Mail<\/a> schicken\.[\s\S]*?<h2>Werde Mitglied im Freunde- und FördererVerein!<\/h2>/,
    );
  });

  test("the Förderverein application and Kuratorium include the published content", async () => {
    const html = (await read("freunde-und-f/index.html")).replaceAll(
      "<!-- -->",
      "",
    );
    const formStart = html.indexOf('<section class="rcds-block rcds-form">');
    const boardStart = html.indexOf("<h2>Kuratorium</h2>");
    assert.ok(formStart >= 0 && boardStart > formStart);
    const application = html.slice(formStart, boardStart);
    const snippets = [
      "Die Satzung des FFK erkenne ich an.",
      "<fieldset disabled",
      "PLZ und Ort",
      "<h3>Mitgliedsbeitrag</h3>",
      "Der Mitgliedsbeitrag beläuft sich auf 25 Euro im Jahr.",
      "Ihre Mitgliedschaft wird erst nach Erteilung dieses Mandats vollwertig.",
      "<h3>Lastschriftmandat</h3>",
      "Zugleich weise ich mein Kreditinstitut an",
      "innerhalb von acht Wochen",
      "Gläubiger-ID: DE50ZZZ00000222557",
      'name="iban"',
      "<h3>Freiwillige Angaben</h3>",
      "Deine (ehemalige) RCDS Gruppe",
      "Anmerkung zum Antrag",
      "Datenschutzerklärung*",
      "Ich stimme hiermit auch der Weitergabe an den RCDS in Bayern e.V. zu.",
      "gemäß Art. 9 Abs. 2 lit. d) Datenschutz-Grundverordnung",
      '<button type="submit">Mitgliedsantrag absenden</button>',
    ];
    let start = 0;
    for (const snippet of snippets) {
      const position = application.indexOf(snippet, start);
      assert.notEqual(position, -1, snippet);
      start = position + snippet.length;
    }
    assert.doesNotMatch(application, /name="mandate"/);
    const board = html.slice(boardStart, html.indexOf("</main>", boardStart));
    assert.match(board, /auf sechs Jahre gewählt\./);
    assert.deepEqual(
      Array.from(board.matchAll(/<h3>([^<]+)<\/h3>/g), ([, name]) => name),
      [
        "Joachim Herrmann, MdL",
        "Markus Blume, MdL",
        "Dorothee Bär, MdB",
        "Prof. Ursula Männle",
        "Oliver Jörg",
      ],
    );
    assert.match(
      board,
      /Ehemaliges Mitglied des Bayerischen Landtags \(2008-2018\)/,
    );
  });

  test("the membership page shows the complete application copy without enabling submission", async () => {
    const html = await read("werde-mitglied/index.html");
    const main =
      html.match(/<main\b[\s\S]*?<\/main>/)?.[0].replaceAll("<!-- -->", "") ??
      "";
    assert.match(main, /<h1>Werde Mitglied!<\/h1>/);
    assert.match(
      main,
      /<p>Dein Online-Aufnahmeantrag wird automatisch[^<]*Originalunterschrift eingereicht werden muss\.<\/p>/,
    );
    assert.doesNotMatch(main, /Welche Gruppe ist|Vorschau mit Beispieldaten/);
    assert.match(main, /<fieldset disabled/);
    const consent =
      main.match(
        /<label\b[^>]*><input[^>]*name="privacy"[^>]*>[\s\S]*?<\/label>/,
      )?.[0] ?? "";
    assert.match(
      consent,
      /<input\b(?=[^>]*type="checkbox")(?=[^>]*required="")[^>]*>/,
    );
    assert.match(
      consent,
      /<strong>Pflichtfeld Datenschutzerklärung\*<\/strong>/,
    );
    assert.match(
      consent,
      /Ich bin mit der Erhebung,[^<]*dem Postweg gleich\.\n\nBei den oben genannten Pflichtangaben[^<]*Tätigkeiten verarbeitet\./,
    );
    assert.match(
      main,
      /<button type="submit">Mitgliedsantrag absenden<\/button>/,
    );
  });

  test("the association menu and board use the published order and portraits", async () => {
    if (!process.env.RCDS_API_URL)
      assert.match(home, />Landesvorstand<\/a>[\s\S]*?>Landesausschuss<\/a>/);
    const board = await read("landesvorstand/index.html");
    assert.match(board, /\/bayern\/landesvorstand-1.webp/);
    assert.equal((board.match(/<img[^>]+src="\/bayern\//g) ?? []).length, 10);
    assert.match(
      await read("verband/landesausschuss/index.html"),
      /Mitglieder des Landesausschusses/,
    );
  });
  test("directory opens with the association introduction and group photo", async () => {
    const directory = await read("hochschulgruppen/index.html");
    const intro = directory.split('class="rcds-link-cards"')[0];
    assert.match(
      intro,
      /<main class="rcds-main rcds-split rcds-editorial-intro"/,
    );
    assert.match(
      intro,
      /<h1>Die Hochschulgruppen<\/h1>[\s\S]*<p>Der RCDS in Bayern e\.V\.[^<]*<\/p><p>Unten findet Ihr unsere zwölf bayerischen Hochschulgruppen[^<]*<a [^>]*href="\/kontakt"[^>]*>direkt bei uns<\/a>!<\/p>[\s\S]*<img[^>]+src="\/bayern\/hochschulgruppen-1\.webp"/,
    );
    assert.ok(existsSync(new URL("bayern/hochschulgruppen-1.webp", root)));
  });
  test("history opens with all four paragraphs and the archival photo", async () => {
    const history = await read("geschichte-des-rcds/index.html");
    const intro = history.split("</section>")[0].split("<main")[1];
    assert.match(intro, /class="rcds-main rcds-split rcds-editorial-intro"/);
    assert.match(intro, /<h1>RCDS in Bayern e\.V\. – Die Anfänge<\/h1>/);
    assert.deepEqual(
      [...intro.matchAll(/<p>([^<]+)<\/p>/g)].map(([, paragraph]) =>
        paragraph.split(" ").slice(0, 4).join(" "),
      ),
      [
        "Die Anfänge des RCDS",
        "Die Tatsache- verbunden mit",
        "Eine landesweite Koordination der",
        "Der wirklich feste Zusammenschluss",
      ],
    );
    assert.match(
      history,
      /<img[^>]+src="\/bayern\/geschichte-des-rcds-1\.webp"[\s\S]*<h2>Ein gemeinsamer Verband<\/h2>/,
    );
  });
  test("search finds the history page by Geschichte", async () => {
    const search = await read("suche/index.html");
    assert.match(
      search,
      /<li[^>]*data-index="[^"]*geschichte des rcds[^"]*"[^>]*><a href="\/geschichte-des-rcds"[^>]*>RCDS in Bayern e\.V\. – Die Anfänge<\/a>/i,
    );
  });
  test("press opens with the signed introduction and Lea's portrait", async () => {
    const press = await read("presse/index.html");
    const intro = press
      .split('<section class="rcds-block rcds-list')[0]
      .split("<main")[1];
    assert.match(
      intro,
      /class="rcds-main rcds-split rcds-editorial-intro rcds-press"/,
    );
    assert.match(
      intro,
      /<h1>Wir erheben unsere Stimme für Bayerns Studenten!<\/h1>/,
    );
    assert.match(
      intro,
      /<a [^>]*href="mailto:presse@rcds-bayern\.de"[^>]*>Mail<\/a>/,
    );
    assert.match(
      intro,
      /<p><em>Lea<\/em><\/p><p><em>Pressesprecherin des RCDS in Bayern e\.V\.<\/em><\/p>/,
    );
    assert.match(
      intro,
      /<img[^>]+src="\/bayern\/lea-borawski\.webp" alt="Lea Borawski, Pressesprecherin"/,
    );
    assert.match(press, /<h2>Pressemitteilungen<\/h2>/);
    assert.match(
      press,
      /rcds-list--cards"><h2>Pressemitteilungen<\/h2><div class="rcds-list__grid"><article>/,
    );
  });
  test("the Bayern contact page pairs its introduction and photo above the form preview", async () => {
    const contact = await read("kontakt/index.html");
    const main = contact.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
    assert.ok(main);
    assert.match(main, /<main class="rcds-main rcds-split rcds-contact"/);
    const [intro, form] = main.split('<section class="rcds-block rcds-form">');
    assert.match(
      intro,
      /<h1>Wir hören Euch zu!<\/h1>[\s\S]*<p>Der RCDS in Bayern e\.V\.[\s\S]*href="\/hochschulgruppen"[^>]*>Hochschulgruppen<\/a>[\s\S]*href="https:\/\/www\.rcds\.de\/"[^>]*>Bundesverband<\/a>/,
    );
    for (const link of [
      "mailto:info@rcds-bayern.de",
      "https://www.facebook.com/rcdsbayern/",
      "https://www.instagram.com/rcdsbayern/",
    ]) {
      assert.ok(intro.includes(`href="${link}"`), link);
    }
    assert.match(
      intro,
      /<p>Wir freuen uns auf den Austausch mit Euch!<\/p>[\s\S]*<img[^>]+src="\/bayern\/kontakt-1\.webp"/,
    );
    assert.ok(existsSync(new URL("bayern/kontakt-1.webp", root)));
    assert.ok(form);
    assert.match(
      form,
      /<h2>Kontaktformular<\/h2>[\s\S]*<form aria-label="Kontaktformular"[^>]*>[\s\S]*<fieldset disabled/,
    );
  });
  test("directory links directly to every chapter domain", async () => {
    const directory = await read("hochschulgruppen/index.html");
    const cards = [
      ...directory.matchAll(/class="rcds-link-card" href="([^"]+)"/g),
    ].map((match) => match[1]);
    assert.deepEqual(
      cards,
      Object.values(domains)
        .filter((d) => d !== domain)
        .map((d) => "https://" + d + "/"),
    );
    const press = await read("presse/index.html");
    assert.equal((press.match(/<article>/g) ?? []).length, 65);
  });
  test("Termine pairs the collage with the intro and the banner with the USA registration", async () => {
    const events = await read("termine/index.html");
    const [intro, trip, meeting] = events.split(
      '<section class="rcds-block rcds-form rcds-form--event">',
    );
    assert.match(intro, /<h1>Anmeldung für Termine<\/h1>/);
    assert.match(intro, /href="\/hochschulgruppen"[^>]*>Hochschulgruppen<\/a>/);
    assert.match(
      intro,
      /class="rcds-text__illustration"[\s\S]*?src="\/bayern\/termine-1\.webp"/,
    );
    assert.doesNotMatch(intro, /termine-2\.webp|rcds-images--strip/);
    assert.match(
      trip,
      /src="\/bayern\/termine-2\.webp"[^>]*><h2>Voranmeldung Delegationsreise USA<\/h2>/,
    );
    assert.match(trip, /Delegationsreise in die USA<\/p>/);
    assert.match(meeting, /Mitgliederversammlung des Fördervereins<\/p>/);
    assert.match(
      trip,
      /2027-04-04[\s\S]*?2027-04-11[\s\S]*?Hinweise zur Anmeldung[\s\S]*?<fieldset disabled[\s\S]*?Staatsangehörigkeit/,
    );
    assert.match(
      meeting,
      /2026-11-07[\s\S]*?18:00[\s\S]*?<fieldset disabled[\s\S]*?FFK-Mitglied/,
    );
    assert.equal((events.match(/<fieldset disabled/g) ?? []).length, 2);
  });
  test("Themen renders the illustrated intro, download and linked topic cards in order", async () => {
    const topics = await read("themen/index.html");
    assert.match(
      topics,
      /<h1>Unsere Themen<\/h1>[\s\S]*?class="rcds-text__copy"[\s\S]*?class="rcds-text__illustration"[\s\S]*?<img src="\/bayern\/themen-1.webp"[\s\S]*?rcds-downloads--columns"><h2>Unsere Grundsatzbeschlüsse<\/h2>[\s\S]*?\.pdf" download=""[\s\S]*?rcds-list--cards"><h2>Themen<\/h2>/,
    );
    const cards = [...topics.matchAll(/<article>[\s\S]*?<\/article>/g)].map(
      ([article]) => article,
    );
    const details = files.filter((file) => file.startsWith("themen-details/"));
    assert.equal(cards.length, details.length);
    assert.match(cards[0], /Beschlussmappe der 78\. LDV 2025/);
    assert.match(
      cards[0],
      /class="rcds-list__highlights"><li>Studentisches Mietrecht<\/li>/,
    );
    assert.match(cards.at(-1), /<p class="rcds-entry-summary">[^<]+<\/p>/);
    for (const card of cards) {
      assert.match(
        card,
        /class="rcds-list__more" href="\/themen-details\/[^"]+"/,
      );
    }
  });
}
if (siteId === "lmu") {
  test("candidate links belong to the menu revision and participate in target validation", () => {
    const pages = [{ pathname: "/" }, { pathname: "/kandidaten" }];
    const menu = navigation(
      "lmu",
      [["Wahl", "/", [["Kandidaten", "/kandidaten"]]]],
      { "/kandidaten": [{ label: "Jura", url: "/veraltet" }] },
    );
    const item = menu.root.props.tabs[0].props.items[0].props;
    assert.equal(findMissingPageLink(menu, pages)?.label, "Jura");
    item.links[0].href = "/kandidaten";
    assert.equal(findMissingPageLink(menu, pages), undefined);
    delete item.links;
    assert.equal(findMissingPageLink(menu, pages), undefined);
  });
}

if (siteId === "tum") {
  test("obsolete targets can be repaired without replacing custom tabs or dropdowns", () => {
    const pages = [{ pathname: "/" }, { pathname: "/vorstand" }];
    const menu = navigation("tum", [
      ["Unser Team", "/team", [["Vorsitz", "/team/vorsitz"]]],
      ["Bayern", "https://rcds-bayern.de/"],
    ]);
    const [team] = menu.root.props.tabs;
    assert.equal(findMissingPageLink(menu, pages)?.label, "Unser Team");
    team.props.href = "/";
    assert.equal(findMissingPageLink(menu, pages)?.label, "Vorsitz");
    team.props.items[0].props.href = "/vorstand/";
    assert.equal(findMissingPageLink(menu, pages), undefined);
  });

  test("TUM carries its own routes and board", async () => {
    assert.match(home, /src="\/tum\/start-2.webp"/);
    if (!process.env.RCDS_API_URL) assert.match(home, /href="\/vorstand"/);
    const board = await read("vorstand/index.html");
    assert.match(
      board,
      /rcds-people--board"><article><h2>Konstantin Berghausen<\/h2><img src="\/tum\/konstantin-berghausen.webp"[\s\S]*?M.Sc. Wirtschaftsinformatik[\s\S]*?href="mailto:vorsitzender@rcds-tum.de"/,
    );
    assert.match(board, /<table>/);
    assert.ok(!files.includes("landesvorstand/index.html"));
  });
}
