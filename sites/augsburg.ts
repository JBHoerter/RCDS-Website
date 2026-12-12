import { photos, page, text, profiles } from "./content";

export const augsburg = [
  page("/unser-vorstand", "Vorstand", [
    profiles([
      {
        personId: "",
        name: "Justine Richter",
        image: "/augsburg/justine-richter.webp",
        role: "Gruppenvorsitzende",
        email: "info@rcds-augsburg.de",
      },
      {
        personId: "",
        name: "Laura Wagner",
        image: "/augsburg/laura-wagner.webp",
        role: "Schatzmeister",
      },
      {
        personId: "",
        name: "Jonas Wiedemann",
        role: "Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Moritz Brocke",
        image: "/augsburg/moritz-brocke.webp",
        role: "Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Christina Düll",
        image: "/augsburg/christina-duell.webp",
        role: "Schriftführerin",
      },
    ]),
  ]),
  page("/aktuelles", "Digitalsteuer in der Diskussion", [
    text(
      "<p>Wann und wie sollten international tätige Digitalunternehmen Steuern zahlen? Dr. Angelika Niebler, Dr. Volker Ullrich, Prof. Dr. Gregor Kirchhof und Prof. Dr. Robert Ullmann diskutierten darüber mit der Augsburger Hochschulgruppe.</p>",
    ),
  ]),
  page("/wir-ueber-uns", "Wir über uns", [
    text(
      "<p>Im studentischen Konvent der Universität Augsburg vertreten wir Studierende aus verschiedenen Fakultäten. Bei unseren Vorträgen und Gesprächsabenden diskutieren wir politische und wirtschaftliche Fragen auch über das eigene Studienfach hinaus.</p>",
    ),
    photos("Unsere Hochschulgruppe", "/augsburg/willkommen-1.webp"),
    text(
      '<p>Am ersten Dienstag jedes Monats um 19 Uhr. Den Treffpunkt erfährst du über <a href="/kontakt">unser Team</a>.</p>',
      "Stammtisch",
    ),
  ]),
];
