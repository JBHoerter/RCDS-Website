import { photos, page, text, list } from "./content";

export const eichstaett = [
  page("/unser-vorstand", "Vorstand", [
    text(
      '<p>Die Vorstellung unseres Vorstands ist in Arbeit. Bis dahin erreichst du die Gruppe über die <a href="/kontakt">Kontaktseite</a>.</p>',
    ),
  ]),
  page("/wir-ueber-uns", "Unsere Werte", [
    text(
      "<p>Die KU ist Deutschlands einzige katholische Universität. Wir setzen uns dort für freie Forschung und Lehre ein. Unsere Hochschulpolitik ist konservativ und liberal geprägt.</p>",
    ),
    text(
      '<p>Bei unseren Treffen besprechen wir konkrete Anliegen aus den Studiengängen der KU. <a href="/kontakt">Sprich uns an.</a></p>',
    ),
  ]),
  page("/aktuelles", "Treffen in Eichstätt", [
    text(
      "<p>Beim Stammtisch kannst du Mitglieder der Hochschulgruppe in kleiner Runde kennenlernen. Über unsere sozialen Kanäle teilen wir den nächsten Treffpunkt mit.</p>",
    ),
    photos(
      "Veranstaltungen der Hochschulgruppe",
      "/eichstaett/aktuelles-1.webp",
    ),
    list("events", "Rückblick"),
  ]),
  page(
    "/aktuelles/events-details/bierwanderung",
    "Wanderung zur Willibaldsburg",
    [
      text(
        "<p>Auf dem Weg zur Burg lernte sich die Gruppe bei einer gemeinsamen Wanderung kennen.</p>",
      ),
    ],
    {
      date: "2022-10-24",
      location: "Eichstätt",
      collection: "events",
      backLink: "/aktuelles",
      time: "16:00",
    },
  ),
  page(
    "/aktuelles/events-details/stammtisch-133",
    "Stammtisch zum Semesterbeginn",
    [
      text(
        "<p>Die Gruppe eröffnete das Semester bei einem gemeinsamen Abend im Bogartz.</p>",
      ),
    ],
    {
      date: "2022-10-18",
      collection: "events",
      backLink: "/aktuelles",
      time: "20:00",
    },
  ),
  page(
    "/aktuelles/events-details/stammtisch-134",
    "Offener Stammtisch",
    [
      text(
        "<p>Eine Woche nach Semesterbeginn konnten neue Interessenten die Mitglieder der Gruppe kennenlernen.</p>",
      ),
    ],
    {
      date: "2022-10-25",
      collection: "events",
      backLink: "/aktuelles",
      time: "20:00",
    },
  ),
];
