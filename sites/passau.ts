import { photos, page, text, cards, downloads, profiles } from "./content";

export const passau = [
  page("/koepfe/vorstand", "Vorstand", [
    profiles([
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/passau/maximilian-becker.webp",
        role: "Vorsitzender",
        email: "vorsitzender@rcds-passau.de",
      },
      {
        personId: "",
        name: "Frederik Graf von Maldeghem",
        image: "/passau/frederik-graf-von-maldeghem.webp",
        role: "1. stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/passau/antonia-deutinger.webp",
        role: "2. stellvertretende Vorsitzende",
        email: "deutinger@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Jakob Klein",
        image: "/passau/jakob-klein.webp",
        role: "3. stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Korbinian Deutinger",
        image: "/passau/korbinian-deutinger.webp",
        role: "Schatzmeister",
      },
      {
        personId: "",
        name: "Laurenz Lang",
        image: "/passau/laurenz-lang.webp",
        role: "Schriftführer",
      },
      {
        personId: "",
        name: "Christian Leitl",
        image: "/passau/christian-leitl.webp",
        role: "Beisitzer",
      },
      {
        personId: "",
        name: "Marie Lausterer",
        image: "/passau/marie-lausterer.webp",
        role: "Beisitzerin",
      },
      {
        personId: "",
        name: "Martin Schönbrunner",
        image: "/passau/martin-schoenbrunner.webp",
        role: "Beisitzer",
      },
      {
        personId: "",
        name: "Nico Schröpfer",
        image: "/passau/nico-schroepfer.webp",
        role: "Beisitzer",
      },
    ]),
  ]),
  page("/wir-ueber-uns", "Wir über uns", [
    text(
      "<p>Unsere Gruppe vertritt Studierende seit den Anfangsjahren der Universität Passau. Über das Studierendenparlament und den Senat nehmen wir Einfluss auf Entscheidungen der Universität.</p>",
    ),
    photos(
      "Unsere Hochschulgruppe",
      "/passau/wir-ueber-uns-1.webp",
      "/passau/willkommen-2.webp",
    ),
    text(
      '<p>Lerne uns bei einem unserer Treffen kennen. Den Mitgliedsantrag und den Vereinszweck findest du unter <a href="/dokumente">Dokumente</a>.</p>',
      "Mitmachen",
    ),
    cards([
      ["Vorstand", "/koepfe/vorstand"],
      ["Mandatsträger", "/koepfe/mandatstraeger"],
      ["Verbandsarbeit", "/koepfe/verbandsarbeit"],
    ]),
  ]),
  page("/koepfe", "Unsere Köpfe", [
    text(
      "<p>Wer übernimmt die Vereinsarbeit, vertritt euch in universitären Gremien und bringt Passauer Themen in die Verbände ein?</p>",
    ),
    photos("Vorsitz des RCDS Passau", "/passau/koepfe-1.webp"),
    cards([
      ["Vorstand", "/koepfe/vorstand", "", "/passau/koepfe-2.webp"],
      ["Mandatsträger", "/koepfe/mandatstraeger", "", "/passau/koepfe-3.webp"],
      ["Verbandsarbeit", "/koepfe/verbandsarbeit", "", "/passau/koepfe-4.webp"],
    ]),
  ]),
  page("/koepfe/mandatstraeger", "Mandatsträger", [
    profiles([
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/passau/antonia-deutinger.webp",
        role: "Senatorin der Universität Passau und Vertreterin des RCDS im Studierendenparlament",
      },
      {
        personId: "",
        name: "Jonas Irlinger",
        image: "/passau/jonas-irlinger.webp",
        role: "Vertreter des RCDS im Studierendenparlament",
      },
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/passau/maximilian-becker.webp",
        role: "Vertreter des RCDS im Studierendenparlament",
      },
      {
        personId: "",
        name: "Nico Schröpfer",
        image: "/passau/nico-schroepfer.webp",
        role: "Vertreter des RCDS im Studierendenparlament",
      },
    ]),
  ]),
  page("/koepfe/verbandsarbeit", "Verbandsarbeit", [
    profiles([
      {
        personId: "",
        name: "Frederik Graf von Maldeghem",
        image: "/passau/frederik-graf-von-maldeghem.webp",
        role: "Stellvertretender Vorsitzender von CREAS, Mitglied des Bundesvorstands und des Bundesfachausschusses Internationales (BFA)",
      },
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/passau/maximilian-becker.webp",
        role: "Stellvertretender Landesvorsitzender des RCDS in Bayern, Mitglied des Bundesfachausschusses Internationales (BFA)",
      },
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/passau/antonia-deutinger.webp",
        role: "Mitglied im Landesvorstand als Referentin für Social Media, Mitglied der CREAS Working Group Social Media",
      },
      {
        personId: "",
        name: "Michael Kleebauer",
        role: "Mitglied im Politischen Beirat des Landesverbands",
      },
      {
        personId: "",
        name: "Korbinian Deutinger",
        image: "/passau/korbinian-deutinger.webp",
        role: "Stellvertretendes Mitglied des Landesschiedsgerichts",
      },
      {
        personId: "",
        name: "Jesper Höppe",
        image: "/passau/jesper-hoeppe.webp",
        role: "Mitglied des Bundesfachausschusses Internationales (BFA)",
      },
    ]),
  ]),
  page("/winterball", "Passauer Winterball", [
    text(
      "<p>Der Winterball am 5. Dezember 2026 führte mit der MS Regina Danubia über die Donau. Der Eintritt von 45 Euro umfasste die Fahrt, ein Menü mit zwei Gängen und die anschließende Feier.</p>",
    ),
    photos(
      "Passauer Winterball",
      "/passau/winterball-1.webp",
      "/passau/winterball-2.webp",
      "/passau/winterball-3.webp",
      "/passau/winterball-4.webp",
    ),
    text(
      "<p>Das Boarding an der Anlegestelle A12 begann um 19 Uhr, die Abfahrt war um 19:30 Uhr. Nach dem Essen eröffneten die Vorsitzenden aus Passau und Bayern die Tanzfläche. Die Tombola unterstützte die Passauer Tafel.</p>",
      "Ablauf",
    ),
    text(
      '<p>Die Anmeldefrist endete am 26. November 2026. <a href="https://forms.gle/o98MEpnwNLpF9Tq56">Zum damaligen Buchungsformular</a>. Bei Rückfragen erreichst du uns unter <a href="mailto:winterball@rcds-passau.de">winterball@rcds-passau.de</a>.</p>',
      "Karten und Kontakt",
    ),
  ]),
  page("/dokumente", "Dokumente", [
    downloads([
      [
        "RCDS Beitrittserklärung",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_passau/Dokumente/RCDS%20Beitrittserkla%CC%88rung.pdf",
      ],
      [
        "Vereinszweck",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_passau/Dokumente/Vereinszweck.pdf",
      ],
    ]),
  ]),
];
