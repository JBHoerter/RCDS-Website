import {
  photos,
  page,
  text,
  cards,
  downloads,
  list,
  profiles,
} from "./content";

export const regensburg = [
  page("/unser-vorstand", "Vorstand", [
    photos(
      "Unsere Hochschulgruppe · RCDS Regensburg",
      "/regensburg/unser-vorstand-1.webp",
    ),
    profiles([
      {
        personId: "",
        name: "Leonie Kaßeckert",
        role: "Vorsitzende des RCDS Regensburg",
        email: "gruppenvorsitzender@rcds-regensburg.de",
      },
      {
        personId: "",
        name: "Sophie Zandt",
        role: "Schatzmeisterin",
        email: "schatzmeister@rcds-regensburg.de",
      },
      {
        personId: "",
        name: "Paul Michalke",
        role: "Stellvertretender Vorsitzender und Geschäftsführer",
      },
      {
        personId: "",
        name: "Lea Borawski",
        role: "Stellvertretende Vorsitzende",
      },
      {
        personId: "",
        name: "Laura Müller",
        role: "Beisitzerin und Beauftragte für Öffentlichkeitsarbeit und Soziale Medien",
      },
      { personId: "", name: "Felix Köppl", role: "Beisitzer und Justiziar" },
      {
        personId: "",
        name: "Antonio Dorner",
        role: "Beisitzer und Schriftführer",
      },
      { personId: "", name: "Julius Hammer", role: "Beisitzer" },
      { personId: "", name: "Ann-Kathrin Grünhäuser", role: "Beisitzer" },
      { personId: "", name: "Linus Eufinger", role: "Beisitzer" },
      { personId: "", name: "Kilian Fischer", role: "Beisitzer" },
      { personId: "", name: "Joseph Mörtl", role: "kooptiert" },
      { personId: "", name: "Stephanie Sedlbauer", role: "kooptiert" },
      { personId: "", name: "Isa Wagner", role: "kooptiert" },
      { personId: "", name: "Simon Mehler", role: "kooptiert" },
    ]),
  ]),
  page("/aktuelles", "Aktuelles", [
    text(
      '<p>An jedem ersten Mittwoch im Monat treffen wir uns zum Stammtisch. Für den nächsten Treffpunkt und weitere Veranstaltungen erreichst du uns über die <a href="/kontakt">Kontaktseite</a>.</p>',
    ),
    list("events", "Veranstaltungsarchiv"),
    cards([["Teilnahmebedingungen für Gewinnspiele", "/meta/gewinnspiele"]]),
  ]),
  page(
    "/aktuelles/events-details/hochschulwahl-2026",
    "Hochschulwahl 2026",
    [
      text(
        "<p>Die Wahl zu den Gremien der Universität Regensburg lief bis zum 17. Juni.</p>",
      ),
    ],
    {
      date: "2026-06-10",
      location: "Universität Regensburg",
      collection: "events",
      backLink: "/aktuelles",
      endDate: "2026-06-17",
    },
  ),
  page(
    "/aktuelles/events-details/online-seminar-mieten-kaufen-bauen",
    "Mieten, kaufen, bauen",
    [
      text(
        "<p>Das Onlineseminar der Hanns-Seidel-Stiftung widmete sich dem Thema Wohnen und Immobilien.</p>",
      ),
      photos(
        "Online-Seminar zu Wohnkosten",
        "/regensburg/online-seminar-mieten-kaufen-bauen-1.webp",
      ),
    ],
    {
      date: "2021-04-28",
      location: "Online",
      collection: "events",
      backLink: "/aktuelles",
      time: "17:15",
      endTime: "18:45",
    },
  ),
  page("/wir", "Wir über uns", [
    text(
      "<p>In Regensburg engagieren wir uns in den Hochschulgremien und organisieren Diskussionsabende, Seminare und Treffen für neue Mitglieder.</p>",
    ),
    photos(
      "RCDS Regensburg",
      "/regensburg/wir-1.webp",
      "/regensburg/wir-2.webp",
    ),
    cards([
      ["Geschichte", "/geschichte"],
      ["Veranstaltungen", "/veranstaltung"],
      ["Arbeit an der Uni", "/organisation"],
    ]),
  ]),
  page("/geschichte", "Geschichte", [
    text(
      "<p>Nach 1945 entstanden zunächst in der sowjetischen Besatzungszone christlich-demokratische Studentengruppen. Viele widersetzten sich der Hochschulpolitik der SED. Nach dem Verbot der Gruppen verlagerte sich die Arbeit in den Westen und nach Berlin.</p>",
    ),
    text(
      '<p>Auch die Regensburger Gruppe ist Teil des <a href="https://rcds-bayern.de/">bayerischen Landesverbands</a>.</p>',
    ),
  ]),
  page("/veranstaltung", "Veranstaltungen", [
    text(
      '<p>Im Dezember zeigen wir „Die Feuerzangenbowle“. Im Frühjahr laden wir die anderen bayerischen Hochschulgruppen zur Regensburger Maidult ein. Im Sommer unterstützen wir unsere Kandidaten für Senat und Konvent im Hochschulwahlkampf.</p><p>Während der Vorlesungszeit treffen wir uns an jedem ersten Mittwoch im Monat zum Stammtisch. Unter <a href="/aktuelles">Aktuelles</a> findest du das Veranstaltungsarchiv.</p>',
    ),
    photos(
      "Veranstaltungen in Regensburg und Bayern",
      "/regensburg/veranstaltung-1.webp",
      "/regensburg/veranstaltung-2.webp",
    ),
  ]),
  page("/organisation", "Unsere Arbeit an der Uni", [
    text(
      "<p>Bei der Hochschulwahl treten wir für die studentischen Gremien an. Aus den Gesprächen mit Kommilitonen entwickeln wir Vorschläge für den Konvent und begleiten ihre Umsetzung in den Ausschüssen.</p>",
    ),
    cards([
      ["Gremien der Universität", "/hochschulpolitik"],
      ["Mitmachen", "/mitmachen/wie-kannst-du-dich-engagieren"],
    ]),
  ]),
  page("/hochschulpolitik", "Hochschulpolitik", [
    text(
      "<p>Im studentischen Konvent, im Senat und im Hochschulrat vertreten wir eure Anliegen. Mitglieder der Gruppe bringen außerdem ihre Erfahrung in Kommissionen und Ausschüsse der Universität ein.</p>",
    ),
    text(
      '<p>Welche Probleme gibt es in deinem Studiengang? Schreibe dem <a href="/kontakt">Vorstand</a>, damit wir die Frage an die zuständigen Vertreter weitergeben können.</p>',
      "Dein Anliegen",
    ),
  ]),
  page(
    "/mitmachen/wie-kannst-du-dich-engagieren",
    "So kannst du dich engagieren",
    [
      text(
        "<p>Schau bei einem Stammtisch vorbei oder hilf bei der Vorbereitung einer Veranstaltung. Wer ein Thema länger begleiten will, kann sich an der Arbeit in den Hochschulgremien beteiligen.</p>",
      ),
      photos(
        "Mitglieder des RCDS Regensburg",
        "/regensburg/wie-kannst-du-dich-engagieren-1.webp",
      ),
      cards([
        ["Mitglied werden", "/mitmachen/mitglied-werden"],
        ["Kontakt", "/kontakt"],
      ]),
    ],
  ),
  page("/mitmachen/mitglied-werden", "Mitglied werden", [
    text(
      '<p>Fülle den Antrag aus und wende dich an <a href="mailto:info@rcds-regensburg.de">info@rcds-regensburg.de</a>.</p>',
    ),
    downloads([
      [
        "Mitgliedsantrag",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_regensburg/Mitgliedsantrag_neu.pdf",
      ],
    ]),
  ]),
  page("/meta/gewinnspiele", "Gewinnspiele", [
    text(
      '<p>Der RCDS Regensburg veranstaltet Gewinnspiele auf Instagram und Facebook. Angaben zur Teilnahme, dem jeweiligen Gewinn und dem Einsendeschluss erhältst du bei der Ausschreibung oder über <a href="/kontakt">unsere Kontaktseite</a>.</p>',
    ),
  ]),
  page(
    "/aktuelles/events-details/tanzkurs-197",
    "Tanzkurs vor dem Passauer Winterball",
    [
      text(
        "<p>In Vorbereitung auf den Winterball traf sich die Gruppe bei der K.D.St.V. Rupertia am Römling 12.</p>",
      ),
    ],
    {
      date: "2024-11-29",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
    },
  ),
  page(
    "/aktuelles/events-details/gemeinsamer-eislaufabend",
    "Eislaufen in der Donau-Arena",
    [
      text(
        "<p>Zum letzten gemeinsamen Abend des Jahres verabredete sich die Gruppe in der Regensburger Donau-Arena.</p>",
      ),
    ],
    {
      date: "2021-12-21",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:30",
      endTime: "21:30",
    },
  ),
  page(
    "/aktuelles/events-details/interne-feuerzangenbowle",
    "Filmabend für Mitglieder",
    [
      text(
        "<p>Für Mitglieder gab es eine gemeinsame Vorführung des Films „Die Feuerzangenbowle“.</p>",
      ),
    ],
    {
      date: "2021-12-01",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
      endTime: "23:00",
    },
  ),
  page(
    "/aktuelles/events-details/bundestagswahl-2021-gespraech-mit-peter-aumer-mdb",
    "Bundestagswahl 2021 mit Peter Aumer",
    [
      text(
        "<p>Bei einem Stammtisch über Zoom stand der Bundestagsabgeordnete Peter Aumer vor der Wahl Rede und Antwort.</p>",
      ),
    ],
    {
      date: "2021-09-21",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
      endTime: "20:30",
    },
  ),
  page(
    "/aktuelles/events-details/csu-rcds-live-mit-dr-markus-soeder",
    "CSU und RCDS live mit Markus Söder",
    [
      text(
        "<p>Die Hochschulgruppe lud zum gemeinsamen Livestream von CSU und RCDS mit Dr. Markus Söder ein.</p>",
      ),
    ],
    {
      date: "2021-09-06",
      collection: "events",
      backLink: "/aktuelles",
      time: "18:00",
    },
  ),
  page(
    "/aktuelles/events-details/neumitgliederempfang",
    "Neumitgliederempfang",
    [
      text(
        "<p>Der Landesverband begrüßte die neuen Mitglieder der bayerischen Hochschulgruppen.</p>",
      ),
    ],
    {
      date: "2021-04-26",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
    },
  ),
  page(
    "/aktuelles/events-details/deadline-gewinnspiel",
    "Ende der Weihnachtsverlosung",
    [
      text(
        "<p>Mit einem Foto der abgegebenen Päckchen konnten Teilnehmer an der Instagram-Verlosung der Gruppe mitmachen.</p>",
      ),
    ],
    {
      date: "2020-12-22",
      collection: "events",
      backLink: "/aktuelles",
      time: "23:00",
    },
  ),
  page(
    "/aktuelles/events-details/rcds-weihnachtsaktion",
    "Weihnachtspäckchen",
    [
      text(
        "<p>Bis zum 16. Dezember nahm die Gruppe Anmeldungen für die kontaktlose Abholung von Weihnachtspäckchen am 18. Dezember an.</p>",
      ),
    ],
    { date: "2020-12-16", collection: "events", backLink: "/aktuelles" },
  ),
  page(
    "/aktuelles/events-details/stammtisch-43",
    "Grillabend zum Semesterende",
    [
      text(
        "<p>Zum Abschluss des Semesters fand der letzte Stammtisch am Grill statt.</p>",
      ),
    ],
    { date: "2019-07-16", collection: "events", backLink: "/aktuelles" },
  ),
];
