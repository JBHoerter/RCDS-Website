import {
  photos,
  list,
  page,
  text,
  cards,
  downloads,
  profiles,
} from "./content";

export const tum = [
  page("/vorstand", "Vorstand", [
    photos(
      "Gruppenfoto der Hochschulgruppe · RCDS TU München",
      "/tum/vorstand-1.webp",
    ),
    profiles([
      {
        personId: "",
        name: "Konstantin Berghausen",
        image: "/tum/konstantin-berghausen.webp",
        role: "Vorsitzender",
        email: "vorsitzender@rcds-tum.de",
      },
      {
        personId: "",
        name: "Tobias Hoppermann",
        image: "/tum/tobias-hoppermann.webp",
        role: "Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Lucas Romier",
        role: "Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Maximilian Labandowsky",
        role: "Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Thomas Hartel",
        image: "/tum/thomas-hartel.webp",
        role: "Schatzmeister",
      },
      { personId: "", name: "Lukas Schleicher", role: "Schriftführer" },
      {
        personId: "",
        name: "Prof. Dr. Maximilian E. Schüle",
        image: "/tum/maximilian-schuele.webp",
        role: "Ehrenvorsitzender",
      },
    ]),
    text(
      "<p>Josef Garz, Kristzian Havasi, Jonas Hörter und Veith Schillinger gehören dem Vorstand als Beisitzer an.</p>",
      "Beisitzer",
    ),
    text("", "Ehemalige Vorsitzende", [
      {
        heading: "Amtszeit",
        values:
          "01/2009 - 02/2011\n02/2011 - 03/2013\n03/2013 - 03/2015\n03/2015 - 01/2017\n01/2017 - 01/2018\n01/2018 - 10/2019\n10/2019 - 11/2021\n11/2021 - 12/2022\nSeit 12/2022",
      },
      {
        heading: "Vorsitz",
        values:
          "Antonia Schervier\nDavid Lindner\nJohannes Küchle\nMaximilian E. Schüle\nSilvia Ermer\nChristoph M. Haderer\nSimon Hafner\nJessica Wieger\nKonstantin Berghausen",
      },
    ]),
  ]),
  page("/dokumente", "Dokumente", [
    downloads([
      [
        "Grundsatzprogramm RCDS TUM",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_tu/Dateien_TUM/RCDS_TUM_Grundsatzprogramm.pdf",
      ],
      [
        "Satzung RCDS TUM",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_tu/Dateien_TUM/Satzung-TUM-2023-04.pdf",
      ],
    ]),
  ]),
  page("/hochschulwahl", "Hochschulwahl 2026", [
    text(
      "<p>Bei den Wahlen an der TU München vertreten wir Studierende aus den verschiedenen Schools. Auf den Themenseiten findest du unsere Vorschläge für den Studienalltag.</p>",
    ),
    photos("Hochschulwahl", "/tum/hochschulwahl-1.webp"),
    cards([
      ["Essensversorgung", "/hochschulwahl/essensversorgung"],
      ["Campus Garching", "/hochschulwahl/ausbau-campus-garching"],
      ["Digitalisierung", "/hochschulwahl/digitalisierung"],
      ["Studienbedingungen", "/hochschulwahl/studienbedingungen"],
    ]),
    text(
      '<p>Frühere Listen und Positionen findest du im <a href="/hochschulwahl21">Wahlarchiv 2021</a>.</p>',
    ),
  ]),
  page("/themen", "Themen an der TUM", [
    text(
      "<p>Studentische Rückmeldungen zu Lehrveranstaltungen sollen konkrete Verbesserungen auslösen. Auch die Vergabe von Abschlussarbeiten muss für alle Bewerber nachvollziehbar sein.</p>",
    ),
    text(
      "<p>Wir setzen uns dafür ein, dass Studierende aus Forschungsprojekten heraus gründen können. Dazu brauchen sie Zugang zu Beratung und den passenden Räumen.</p>",
      "Aus der Forschung in die Gründung",
    ),
    text(
      "<p>In Garching brauchen wir Wohnheimplätze, Lernräume und eine gute Anbindung. Auch zwischen den Standorten müssen Lehrveranstaltungen erreichbar bleiben.</p>",
      "Campus und Mobilität",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Dokumente", "/dokumente"],
      ["Veranstaltungsarchiv", "/aktuelles"],
    ]),
  ]),
  page("/hochschulwahl/essensversorgung", "Essensversorgung", [
    text(
      "<p>Wir schlagen Wasserspender in Mensen und StuCafés, einen Supermarkt im Galileo und Außenplätze für die Innenstadtmensa vor. Die Cafeteria im MPI-Gebäude soll das Studierendenwerk betreiben.</p>",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl/ausbau-campus-garching", "Campus Garching", [
    text(
      "<p>Mehr Wohnheimplätze direkt am Campus würden lange Pendelwege vermeiden. Wir setzen uns dafür ein, geeignete Grundstücke der TUM zu nutzen und kostenlose Parkmöglichkeiten für Studierende aus dem Münchner Norden zu erhalten.</p>",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl/digitalisierung", "Digitalisierung", [
    text(
      "<p>Große Vorlesungen sollen als Aufzeichnung verfügbar bleiben, besonders bei Veranstaltungen an mehreren Standorten. Weitere Ziele sind Online-Einsichten über TUMexam, mehr eduroam-Zugangspunkte und der Einsatz von Open-Source-Software.</p>",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl/studienbedingungen", "Studienbedingungen", [
    text(
      "<p>Wir wollen das 29-Euro-Ticket erhalten, die digitalen Bibliotheksbestände ausbauen und freie Seminarräume in der Prüfungsphase zum Lernen öffnen. Wasserspender und Automaten helfen auch am Wochenende.</p>",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl21", "Hochschulwahl 2021", [
    cards([
      ["Senat", "/hochschulwahl21/senat"],
      ["School of Management", "/hochschulwahl21/management"],
      ["Verpflegung", "/hochschulwahl21/essensversorgung"],
      ["Campus Garching", "/hochschulwahl21/garching"],
      ["Digitalisierung", "/hochschulwahl21/digitalisierung"],
      ["365-Euro-Ticket", "/hochschulwahl21/ticket"],
      ["Lehre", "/hochschulwahl21/lehre"],
    ]),
  ]),
  page("/hochschulwahl21/senat", "Kandidaten für den Senat 2021", [
    profiles([
      {
        personId: "",
        name: "Simon Hafner",
        image: "/tum/wahl-simon-hafner.webp",
        role: "Senat",
      },
      {
        personId: "",
        name: "Lisa Craiss",
        image: "/tum/wahl-lisa-craiss.webp",
        role: "Senat",
      },
      {
        personId: "",
        name: "Alexander Müller",
        image: "/tum/wahl-alexander-mueller.webp",
        role: "Senat",
      },
      {
        personId: "",
        name: "Adrián Löwenberg",
        image: "/tum/wahl-adrian-loewenberg.webp",
        role: "Senat",
      },
      {
        personId: "",
        name: "Jessica Wieger",
        image: "/tum/wahl-jessica-wieger.webp",
        role: "Senat",
      },
      {
        personId: "",
        name: "Reinhard Wiesmayr",
        image: "/tum/wahl-reinhard-wiesmayr.webp",
        role: "Senat",
      },
    ]),
  ]),
  page("/hochschulwahl21/management", "School of Management 2021", [
    profiles([
      { personId: "", name: "Lisa Craiss", role: "TUM School of Management" },
      {
        personId: "",
        name: "Jessica Wieger",
        role: "TUM School of Management",
      },
    ]),
  ]),
  page("/hochschulwahl21/essensversorgung", "Verpflegung 2021", [
    text(
      "<p>2021 standen die Versorgung am Campus, Zugang zu Trinkwasser und die Mensen auf dem Wahlprogramm.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/garching", "Campus Garching 2021", [
    text(
      "<p>Die Gruppe warb bei der Wahl 2021 für studentisches Wohnen und eine bessere Anbindung des Standorts Garching.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/digitalisierung", "Digitalisierung 2021", [
    text(
      "<p>Aufzeichnungen und die digitale Einsicht in Prüfungen gehörten 2021 zu unseren Forderungen.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/ticket", "365-Euro-Ticket 2021", [
    text(
      "<p>Im Wahlprogramm 2021 forderte der RCDS ein Jahresticket für 365 Euro.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/lehre", "Lehre 2021", [
    text(
      "<p>Auch nach der Rückkehr in den Hörsaal sollten Vorlesungen zusätzlich als Aufzeichnung bereitstehen.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page(
    "/aktuelles/events-details/tanzkurs-50",
    "Tanzkurs",
    [
      text(
        "<p>Zur Ballsaison lud die Hochschulgruppe zu einem zweistündigen Tanzkurs ein.</p>",
      ),
    ],
    {
      date: "2019-12-12",
      location: "",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
      endTime: "21:00",
    },
  ),
  page(
    "/aktuelles/events-details/besuch-der-ringvorlesung-umwelt-und-stammtisch",
    "Ringvorlesung Umwelt",
    [
      text(
        "<p>Nach der Vorlesung traf sich die Gruppe zum offenen Stammtisch in der Nähe des Hörsaals.</p>",
      ),
    ],
    {
      date: "2019-11-27",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:30",
      endTime: "23:00",
    },
  ),
  page(
    "/aktuelles/events-details/Konst_Sitzung_WS1819_1",
    "Konstituierende Sitzung",
    [
      text(
        "<p>Der neu gewählte Vorstand lud nach der Klausurenphase zur konstituierenden Sitzung ein.</p>",
      ),
    ],
    {
      date: "2019-04-09",
      collection: "events",
      backLink: "/aktuelles",
      time: "18:30",
      endTime: "21:00",
    },
  ),
  page("/aktuelles", "Veranstaltungsarchiv", [list("events")]),
];
