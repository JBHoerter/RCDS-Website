import { photos, page, text, list } from "./content";

export const eichstaett = [
  page("/unser-vorstand", "A bissl dauert's noch...", [
    text(
      "<p>Die Seite wird gerade aktualisiert.</p>" +
        "<p>In Kürze können wir euch hier unsere Vorstandsmitglieder präsentieren!</p>",
    ),
  ]),
  page("/wir-ueber-uns", "Wir über uns", [
    text(
      "<p>Als konservativ-liberale Hochschulgruppe setzen wir uns für eine ideologiefreie, effiziente Hochschulpolitik an der KU ein. Unser Ziel ist es, den RCDS an der KU noch weiter zu etablieren und uns mit Themen wie einer besseren Digitalisierung an der KU, weiteren Möglichkeiten für alle Studenten, nachhaltigen Projekten und einer inhaltlich klaren Linie als einzige realitätsnahe Option zu positionieren.</p>" +
        "<p>Neben regelmäßigen Stammtischen veranstalten wir außerdem Vorträge, Spieleabende und Partys. Wichtig ist für uns der Einsatz für unsere Universität, aber auch für die Gemeinschaft vor Ort und den gegenseitigen Austausch.</p>" +
        "<p>Wenn auch du Lust hast, dich aktiv für deine Interessen einzusetzen und gleichzeitig bayernweit/bundesweit Gleichgesinnte kennenzulernen, melde dich!</p>",
    ),
  ]),
  page("/aktuelles", "Treffen", [
    photos("Stammtisch des RCDS Eichstätt", "/eichstaett/aktuelles-1.webp"),
    text(
      "<p>Damit dir schon einmal ein paar Gesichter bekannt sind, gibt es hier einen Einblick von einem unserer Stammtische.</p>" +
        "<p><em>Wir treffen uns regelmäßig, auch um uns spontan auszutauschen.</em></p>",
    ),
    list("events", "Rückblick"),
  ]),
  page(
    "/aktuelles/events-details/bierwanderung",
    "Bierwanderung",
    [
      text(
        "<p><strong>zur Willibaldsburg mit Flunkyball-Turnier</strong></p>" +
          "<p><strong>um 16 Uhr</strong><br>Treffpunkt: Springbrunnen vor dem KGA</p>" +
          "<p>Die ideale Gelegenheit, um Eichstätt, neue Freunde und gutes Bier kennenzulernen! Wir freuen uns auf euch!</p>",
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
    "Stammtisch",
    [
      text(
        "<p><strong>um 20 Uhr</strong></p>" +
          "<p><strong>im Bogartz</strong></p>" +
          "<p>Lasst uns gemeinsam auf das neue Semester anstoßen! Wir freuen uns auf jeden, der kommt!</p>",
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
    "Stammtisch",
    [
      text(
        "<p><strong>um 20 Uhr</strong></p>" +
          "<p><strong>im Bogatz</strong></p>" +
          "<p>Neue und alte Gesichter sind herzlich willkommen! Wir freuen uns auf euch!</p>",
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
