import { page, text, board } from "./content";

export const augsburg = [
  page("/unser-vorstand", "Der Vorstand", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Liebe Freunde des RCDS Augsburg,</p>" +
          "<p>Wir treten für den Erhalt konservativer, liberaler und christlich-sozialer Werte ein und engagieren uns ehrenamtlich für hochschulpolitische Ziele und Verbesserungen des Studiums und der Lehre an der Universität Augsburg und in Bayern.</p>" +
          "<p>Um die Arbeit der Gruppe zu koordinieren und unsere Interessen über Augsburg hinaus zu vertreten und umzusetzen, wählen wir während des Wintersemesters einen neuen Vorstand.</p>" +
          "<p>Für Fragen und Anregungen steht Euch der gesamte Vorstand jederzeit gerne zur Verfügung.</p>",
        justify: true,
      },
    },
    board([
      {
        personId: "",
        name: "Justine Richter",
        image: "/augsburg/justine-richter.webp",
        role: "Gruppenvorsitzende",
        biography: "<p><strong>Studiengang:</strong> Sozialwissenschaften</p>",
        email: "info@rcds-augsburg.de",
      },
      {
        personId: "",
        name: "Laura Wagner",
        image: "/augsburg/laura-wagner.webp",
        role: "Schatzmeister",
        biography: "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>",
      },
      {
        personId: "",
        name: "Jonas Wiedemann",
        role: "Stellvertretender Vorsitzender",
        biography: "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>",
      },
      {
        personId: "",
        name: "Moritz Brocke",
        image: "/augsburg/moritz-brocke.webp",
        role: "Stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> LA Gym - Deutsch, Geschichte, Sozialkunde</p>" +
          "<p><strong>Semester:</strong> 5. Semester</p>",
      },
      {
        personId: "",
        name: "Christina Düll",
        image: "/augsburg/christina-duell.webp",
        role: "Schriftführerin",
        biography:
          "<p><strong>Studiengang:</strong> Lehramt an Grundschulen</p>" +
          "<p><strong>Semester:</strong> 5. Semester</p>",
      },
    ]),
  ]),
  page("/aktuelles", "Aktuelles", [
    text(
      "<p>Thema: Die Digitalsteuer - Wann kommt die Große Abrechnung? Wir möchten uns nochmal bei unseren Experten Dr. Angelika Niebler , Dr. Volker Ullrich , Prof. Dr. Gregor Kirchhof, Prof. Dr. Robert Ullmann, bei unserem Moderator Florian Daxenberger und natürlich bei allen Gästen für die tolle Veranstaltung bedanken. Wir freuen uns schon auf die nächste Veranstaltung.</p>",
    ),
  ]),
  page("/wir-ueber-uns", "Das sind Wir!", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          '<p>Wir sind der "Ring Christlich-Demokratischer-Studenten Augsburg e.V.", auch als RCDS Augsburg abgekürzt. Wir sind eine der politischen Hochschulgruppen an der Universität Augsburg.</p>' +
          "<p>Wir vertreten Euch aktiv im Konvent und ermöglichen den studienübergreifenden Austausch unter den Studenten und veranstalten zum Beispiel Vorträge und Diskussionen zu unterschiedlichen politischen und aktuellen Themen.</p>" +
          '<p>Unser Stammtisch findet dienstags um 19:00 Uhr statt. Den nächsten Termin und den Treffpunkt erfahrt ihr auf unseren <a href="/kontakt">Social-Media-Kanälen</a>.</p>' +
          "<p>Für weitere Informationen könnt ihr uns gerne anschreiben.</p>",
        imageLeft: true,
        illustration: {
          src: "/augsburg/willkommen-1.webp",
          alt: "Mitglieder des RCDS Augsburg",
        },
      },
    },
  ]),
];
