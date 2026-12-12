import { photos, page, text, list, profiles } from "./content";

export const bamberg = [
  page("/unser-vorstand", "Unser aktueller Vorstand", [
    photos("Vorstand des RCDS Bamberg", "/bamberg/unser-vorstand-1.webp"),
    profiles(
      [
        {
          personId: "",
          name: "Lea Pralle",
          role: "Gruppenvorsitzende",
          biography: "<p>(dritte von links)</p>",
        },
        {
          personId: "",
          name: "Annika Reichel",
          role: "Stellvertretende Vorsitzende",
          biography: "<p>(fünfte von links)</p>",
        },
        {
          personId: "",
          name: "Tim Grubert",
          role: "Schatzmeister",
          biography: "<p>(erster von links)</p>",
        },
        {
          personId: "",
          name: "Malte Benda",
          role: "Geschäftsführer",
          biography: "<p>(Bild folgt noch)</p>",
        },
        {
          personId: "",
          name: "Marek Trukenbrod",
          role: "Schriftführer",
          biography: "<p>(zweiter von links)</p>",
        },
      ],
      "",
      "rows",
    ),
  ]),
  page("/hochschulwahl", "Unsere Arbeit Studierendenparlament", [
    text(
      "<p>Mit zwei Sitzen im Studierendenparlament (StuPa) vertreten wir die Interessen der Studierenden an der Universität Bamberg. Dort bringen wir Anträge ein, gestalten hochschulpolitische Entscheidungen mit und setzen uns für konkrete Verbesserungen im Studienalltag ein.</p>",
    ),
    text(
      "<ul>" +
        "<li><p>Verlängerung der An- und Abmeldefristen für Prüfungen, um Studierenden mehr Flexibilität zu ermöglichen.</p></li>" +
        "<li><p>Mehr Wasserspender auf dem Campus, damit kostenloses Trinkwasser an allen Universitätsstandorten verfügbar ist.</p></li>" +
        "<li><p>Digitale Abgabe schriftlicher Prüfungsleistungen, damit Hausarbeiten, Seminararbeiten und weitere schriftliche Arbeiten universitätsweit online eingereicht werden können.</p></li>" +
        "</ul>",
      "Unsere Schwerpunkte",
    ),
    text(
      "<p>Wir stehen für eine sachorientierte Hochschulpolitik mit konkreten Lösungen statt Symbolpolitik. Unser Ziel ist es, die Studienbedingungen an der Universität Bamberg Schritt für Schritt zu verbessern und die Interessen der Studierenden zuverlässig zu vertreten.</p>",
      "Unser Anspruch:",
    ),
  ]),
  page(
    "/termine",
    "Ein kleiner Einblick in unsere Vergangenen Veranstaltungen",
    [
      photos(
        "Veranstaltungen",
        "/bamberg/termine-1.webp",
        "/bamberg/termine-2.webp",
        "/bamberg/termine-3.webp",
        "/bamberg/termine-4.webp",
        "/bamberg/termine-5.webp",
        "/bamberg/termine-6.webp",
        "/bamberg/termine-7.webp",
        "/bamberg/termine-8.webp",
        "/bamberg/termine-9.webp",
        "/bamberg/termine-10.webp",
        "/bamberg/termine-11.webp",
        "/bamberg/termine-12.webp",
        "/bamberg/termine-13.webp",
        "/bamberg/termine-14.webp",
        "/bamberg/termine-15.webp",
        "/bamberg/termine-16.webp",
      ),
      text(
        '<p>13.10. Ersti "Survival Night" mit der JU Bamberg: 19 Uhr in Ahörnla (Obere Sandstraße 24, Bamberg)</p>' +
          "<p>20.10. Sunset &amp; Spritz: 17 Uhr bei auf der Oberen Brücke</p>" +
          "<p>27.10. Regelmäßiger Stammtisch: 20 Uhr im Ahörnla (Obere Sandstraße 24, Bamberg)</p>" +
          "<p>04.11. Besuch mit dem RCDS Nürnberg und München der Synagoge in Nürnberg: 19 Uhr (Orthodoxe Synagoge und Jüdische Gemeinde Nürnberg), Anmeldung bis 14.10. möglich (Plätze sind begrenzt!)</p>" +
          "<p>Kommt gerne vorbei: Egal ob zu einer unserer Veranstaltungen, zu unserem regelmäßigen Stammtisch Dienstags im Ahörnla und schreibt uns einfach an, falls ihr Fragen habt. Euer RCDS Bamberg ;)</p>",
      ),
      list("events", "Rückblick"),
    ],
  ),
  page(
    "/aktuelles/events-details/tag-der-bundeswehr",
    "Tag der Bundeswehr",
    [],
    {
      date: "2026-06-06",
      location: "Weiden in der Oberpfalz",
      collection: "events",
      backLink: "/termine",
    },
  ),
];
