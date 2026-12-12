import {
  photos,
  page,
  text,
  cards,
  downloads,
  list,
  profiles,
} from "./content";

export const bayreuth = [
  page("/wir-ueber-uns/vorstand", "Vorstand", [
    profiles([
      {
        personId: "",
        name: "Daria Rauschelbach",
        image: "/bayreuth/daria-rauschelbach.webp",
        role: "Vorsitzende",
        email: "info@rcds-bayreuth.de",
      },
      {
        personId: "",
        name: "Frederick Strösser",
        image: "/bayreuth/frederick-stroesser.webp",
        role: "Erster stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Marisella Geißler",
        image: "/bayreuth/marisella-geissler.webp",
        role: "Zweite stellvertretende Vorsitzende",
      },
      {
        personId: "",
        name: "Felix Schreiber",
        image: "/bayreuth/felix-schreiber.webp",
        role: "Schatzmeister",
      },
      {
        personId: "",
        name: "Susanna Naumer",
        image: "/bayreuth/susanna-naumer.webp",
        role: "Leiterin des politischen Beirats",
      },
      {
        personId: "",
        name: "Luca Schleicher",
        image: "/bayreuth/luca-schleicher.webp",
        role: "Schriftführer",
      },
      {
        personId: "",
        name: "Frederick Tjaden",
        image: "/bayreuth/frederick-tjaden.webp",
        role: "Beisitzer",
      },
      {
        personId: "",
        name: "Ulrike Niederkleine",
        image: "/bayreuth/ulrike-niederkleine.webp",
        role: "Beisitzerin",
      },
      {
        personId: "",
        name: "Adrian Bär",
        image: "/bayreuth/adrian-baer.webp",
        role: "Mitglied des RCDS Landesvorstandes",
      },
      {
        personId: "",
        name: "Julia Höhmann",
        image: "/bayreuth/julia-hoehmann.webp",
        role: "Kreisvorsitzende JU Bayreuth-Stadt",
      },
    ]),
  ]),
  page("/das-sind-wir", "Köpfe", [
    text(
      "<p>Vom Vorstand bis zum Studierendenparlament übernehmen unsere Mitglieder Aufgaben an der Universität und im Verband.</p>",
    ),
    cards([
      ["Über uns", "/wir-ueber-uns/ueber-den-rcds"],
      [
        "Vorstand",
        "/wir-ueber-uns/vorstand",
        "",
        "/bayreuth/das-sind-wir-1.webp",
      ],
      [
        "Politischer Beirat",
        "/politischer-beirat",
        "",
        "/bayreuth/das-sind-wir-2.webp",
      ],
      [
        "Mandatsträger",
        "/wir-ueber-uns/mandatstraeger-404",
        "",
        "/bayreuth/das-sind-wir-3.webp",
      ],
      [
        "Land und Bund",
        "/das-sind-wir/land-und-bund",
        "",
        "/bayreuth/das-sind-wir-4.webp",
      ],
    ]),
  ]),
  page("/wir-ueber-uns/ueber-den-rcds", "Über den RCDS Bayreuth", [
    text(
      "<p>Wagners Walküre ist das Symbol der Bayreuther Gruppe. Wir verbinden unsere Arbeit für freie wissenschaftliche Debatten und gegen Antisemitismus mit politischer Bildung und Veranstaltungen in der Festspielstadt.</p>",
    ),
    text(
      "<p>Die Qualität der Lehre, faire Prüfungen und der Austausch mit Unternehmen und Gründern sind Schwerpunkte unserer Hochschulpolitik.</p>",
      "Unsere Arbeit",
    ),
  ]),
  page("/wir-ueber-uns/mandatstraeger-404", "Mandatsträger", [
    text(
      "<p>Bei der Wahl 2026 gewann die Gruppe gegenüber dem Vorjahr einen weiteren Sitz im Studierendenparlament hinzu.</p>",
    ),
    profiles([
      { personId: "", name: "Luca Schleicher", role: "Hochschulrat" },
      { personId: "", name: "Daria Rauschelbach", role: "Senat" },
      { personId: "", name: "Frederick Strösser", role: "Sprecher StuBSI" },
      {
        personId: "",
        name: "Ulrike Niederkleine",
        role: "Teil der Präsidialkommission für Internationales",
      },
    ]),
  ]),
  page("/politischer-beirat", "Politischer Beirat", [
    text(
      "<p>Der Vorstand beruft für jeweils ein Jahr drei bis zehn Mitglieder in den Beirat. Sie beraten den Vorstand zum Programm und erarbeiten Anträge für das Studierendenparlament und die Versammlungen des Landesverbandes.</p>",
    ),
    profiles([{ personId: "", name: "Susanna Naumer", role: "Leitung" }]),
  ]),
  page("/das-sind-wir/land-und-bund", "Land und Bund", [
    text(
      "<p>Über die Landesdelegiertenversammlung und die Gremien auf Bundesebene tragen wir Bayreuther Anliegen über den Campus hinaus.</p>",
    ),
    profiles([
      { personId: "", name: "Adrian Bär", role: "Landesschatzmeister" },
      {
        personId: "",
        name: "Susanna Naumer",
        role: "Politischer Beirat des Landesverbands, Task Force Inhalte",
      },
    ]),
    cards([
      ["RCDS Bayern", "https://rcds-bayern.de/"],
      ["RCDS Bundesverband", "https://www.rcds.de/"],
    ]),
  ]),
  page("/hochschulwahl", "Wahl zum Studierendenparlament", [
    text(
      "<p>Die Studenten der Universität Bayreuth wählen jedes Jahr ein Parlament mit 29 Mitgliedern. Wir setzen uns für mehr Lernplätze, einfachere Verwaltungsabläufe und den Austausch mit Politik und Gesellschaft ein.</p>",
    ),
    photos(
      "Hochschulwahl",
      "/bayreuth/hochschulwahl-1.webp",
      "/bayreuth/hochschulwahl-2.webp",
      "/bayreuth/hochschulwahl-3.webp",
      "/bayreuth/hochschulwahl-4.webp",
    ),
    text(
      "<p>Das Wahlprogramm zur Wahl 2026 steht auf Deutsch und Englisch zur Verfügung.</p>",
      "Wahlprogramm 2026",
    ),
    downloads([
      [
        "Wahlprogramm 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/hochschulwahl%202026/Wahlprogramm%202026.pdf",
      ],
      [
        "Election program 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/hochschulwahl%202026/Election%20program%202026.pdf",
      ],
    ]),
    cards([["Mandatsträger", "/wir-ueber-uns/mandatstraeger-404"]]),
  ]),
  page("/veroeffentlichungen", "Veröffentlichungen", [
    text(
      "<p>Hier findest du unsere Pressearbeit und die Reihe #tiefergehen.</p>",
    ),
    cards([
      ["Presse", "/presse"],
      ["#tiefergehen", "/veroeffentlichungen/tiefergehen"],
    ]),
  ]),
  page("/presse", "Presse", [list("press")]),
  page(
    "/presse/kein-antisemitismus-am-campus",
    "Offener Brief gegen Antisemitismus",
    [
      text(
        "<p>Nach einer Diskussion an der Universität wandte sich der RCDS Bayreuth mit einem offenen Brief an die Hochschulleitung.</p>",
      ),
      downloads([
        [
          "PM Antisemitismus",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/PM%20Antisemitismus.pdf",
        ],
      ]),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page("/veroeffentlichungen/tiefergehen", "#tiefergehen", [list("reports")]),
  page(
    "/veroeffentlichungen/tiefergehen/1-advent-2023",
    "1. Advent 2023",
    [
      text(
        "<p>Was bedeutet die Ankunft Jesu heute? Der Beitrag zum ersten Advent fragt, wie Menschen sich auf Weihnachten vorbereiten.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-12-03",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/tiefergehen/buss-und-bettag-484",
    "Buß- und Bettag",
    [
      text(
        "<p>Pfarrer Dr. Carsten Brall beschäftigt sich damit, wie das Eingestehen von Schuld den Weg zur Versöhnung mit anderen öffnen kann.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-11-22",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/tiefergehen/erntedank",
    "Erntedank",
    [
      text(
        "<p>Ein Gebet Edith Steins begleitet die Überlegungen zum Danken und zum Vertrauen auf Gott.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-10-01",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/ostern",
    "Ostern",
    [
      text(
        "<p>Im Mittelpunkt des Osterbeitrags steht die Bedeutung der Auferstehung Jesu für den christlichen Glauben.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-04-09",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/weihnachten",
    "Weihnachten",
    [
      text(
        "<p>Der Weihnachtsbeitrag führt von der Feier des Heiligen Abends zurück zur Geburt Jesu.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2022-12-24",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/1-advent",
    "1. Advent",
    [
      text(
        "<p>Johannes der Täufer steht am Beginn der Bayreuther Betrachtung zur Adventszeit.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2022-11-27",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page("/mitmachen", "Mitglied werden", [
    text(
      "<p>Studierende in Bayreuth können sich als aktive Mitglieder an Veranstaltungen und der Arbeit in den Gremien beteiligen. Auch eine Fördermitgliedschaft ist möglich.</p>",
    ),
    photos("Mitglied werden", "/bayreuth/mitmachen-1.webp"),
    cards([
      ["Mitgliedsantrag", "/mitmachen/mitgliedsformular"],
      ["Kontakt", "/kontakt"],
    ]),
  ]),
  page("/mitmachen/mitgliedsformular", "Mitgliedsantrag", [
    downloads([
      [
        "Antrag auf Mitgliedschaft",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/Alte%20Elemente/Antrag%20auf%20Mitgliedschaft.pdf",
      ],
    ]),
  ]),
];
