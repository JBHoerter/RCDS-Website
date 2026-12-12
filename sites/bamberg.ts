import { photos, page, text, list, profiles } from "./content";

export const bamberg = [
  page("/unser-vorstand", "Vorstand", [
    photos(
      "Unsere Hochschulgruppe · RCDS Bamberg",
      "/bamberg/unser-vorstand-1.webp",
    ),
    profiles([
      { personId: "", name: "Lea Pralle", role: "Vorsitzende" },
      {
        personId: "",
        name: "Annika Reichel",
        role: "Stellvertretende Vorsitzende",
      },
      { personId: "", name: "Tim Grubert", role: "Schatzmeister" },
      { personId: "", name: "Malte Benda", role: "Geschäftsführer" },
      { personId: "", name: "Marek Trukenbrod", role: "Schriftführer" },
    ]),
  ]),
  page("/hochschulwahl", "Hochschulwahl", [
    text(
      "<p>Mit zwei Sitzen im Studierendenparlament der Otto-Friedrich-Universität bringen wir studentische Anliegen zur Abstimmung. Dazu reichen wir Anträge ein und verhandeln mit anderen Gruppen über gemeinsame Vorhaben.</p>",
    ),
    text(
      '<p>Welche Fragen soll das Parlament aufgreifen? <a href="/kontakt">Schick uns deinen Vorschlag.</a></p>',
    ),
  ]),
  page("/termine", "Veranstaltungen", [
    text(
      '<p>Seminare und gemeinsame Ausflüge gehören zu unserem Programm in Bamberg. Für das nächste Treffen kannst du <a href="/kontakt">direkt bei uns nachfragen</a>.</p>',
    ),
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
    list("events", "Rückblick"),
  ]),
  page(
    "/aktuelles/events-details/tag-der-bundeswehr",
    "Tag der Bundeswehr",
    [
      text(
        "<p>Die Bamberger Hochschulgruppe besuchte den Aktionstag in Weiden.</p>",
      ),
    ],
    {
      date: "2026-06-06",
      location: "Weiden in der Oberpfalz",
      collection: "events",
      backLink: "/termine",
    },
  ),
];
