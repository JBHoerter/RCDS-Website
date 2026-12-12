import { photos, page, text, downloads, profiles } from "./content";

export const nuernberg = [
  page("/unser-vorstand", "Vorstand", [
    profiles([
      { personId: "", name: "Finn Wirner", role: "Vorsitzender" },
      {
        personId: "",
        name: "Leon Tuchscherer",
        role: "1. Stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Johannes Lorz",
        role: "2. Stellvertretender Vorsitzender",
      },
      { personId: "", name: "Alina Bartholme", role: "Geschäftsführerin" },
      { personId: "", name: "Linus Kraus", role: "Schatzmeister" },
      { personId: "", name: "David Brandl", role: "Schriftführer" },
    ]),
  ]),
  page("/wir-ueber-uns", "Wir über uns", [
    text(
      "<p>Als unabhängige, überkonfessionelle Hochschulgruppe der FAU vertreten wir am Standort Nürnberg die Interessen der Studierenden. Für Erstsemester bieten wir einen Infoabend und gemeinsame Touren an.</p>",
    ),
    photos("Unsere Hochschulgruppe", "/nuernberg/wir-ueber-uns-1.webp"),
    text(
      '<p>Zum Mitmachen kannst du uns auf <a href="/kontakt">Instagram oder per E-Mail</a> erreichen. Dort erhältst du auch den Mitgliedsantrag.</p>',
    ),
    downloads([
      [
        "Beitrittserklärung RCDS Nürnberg",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_nuernberg/Beitrittserkl%C3%A4rung_RCDS_N%C3%BCrnberg.pdf",
      ],
    ]),
  ]),
  page("/aktuelles/aktuelles-details/beerpong-regeln", "Beerpong-Turnier", [
    text(
      '<p>Zwei Teams mit je zwei oder drei Personen spielen gegeneinander. Wer anfängt, entscheidet ein Münzwurf oder eine Runde Schere, Stein, Papier. Jedes Team wirft pro Runde zwei Bälle. Danach werden die getroffenen Becher entfernt. Wer zuerst alle gegnerischen Becher trifft, gewinnt.</p><h2>Besondere Würfe</h2><ul><li>Ein Aufsetzer zählt doppelt. Nach der ersten Berührung mit Tisch oder Becher darf das andere Team den Ball abfangen.</li><li>Rollt der Ball über den Tisch zurück, darf der Werfer ihn vor dem Bodenkontakt fangen und einen Trickwurf versuchen.</li><li>Vor Spielbeginn vereinbaren beide Teams, ob zwei Treffer in einer Runde zu zwei weiteren Würfen berechtigen.</li></ul><p>Einmal im Spiel darf jedes Team die Becher neu zusammenstellen lassen. Fragen zum Ablauf beantwortet der <a href="/kontakt">RCDS Nürnberg</a>.</p>',
    ),
  ]),
];
