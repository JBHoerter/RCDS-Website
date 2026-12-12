import { page, text, cards, downloads, list, profiles } from "./content";

export const wuerzburg = [
  page("/unser-vorstand", "Vorstand", [
    profiles([
      {
        personId: "",
        name: "Fabian Kotschenreuther",
        role: "Vorsitzender",
        email: "info@rcds-wuerzburg.de",
      },
      { personId: "", name: "Senta Ziegler", role: "stv. Vorsitzende" },
      { personId: "", name: "Emilia Rosatti", role: "stv. Vorsitzende" },
      { personId: "", name: "Anna Junghänel", role: "stv. Vorsitzende" },
      { personId: "", name: "Jonas Weinhold", role: "Geschäftsführer" },
      { personId: "", name: "Sinan Schuler", role: "Schatzmeister" },
      { personId: "", name: "Laura Rumpel", role: "Schriftführerin" },
      { personId: "", name: "Timo Menschner", role: "Beisitzer" },
      { personId: "", name: "David Mettenborg", role: "Beisitzer" },
      { personId: "", name: "Lars Willen", role: "Beisitzer" },
    ]),
  ]),
  page("/wir-ueber-uns", "Über uns", [
    text(
      "<p>Wir sind die christlich-demokratische Hochschulgruppe an der Julius-Maximilians-Universität. Bei der Hochschulwahl treten wir zum studentischen Parlament an.</p>",
    ),
    text(
      "<p>Komm zu einem unserer Abende oder schreib uns. Den Antrag kannst du hier herunterladen.</p>",
      "Mitmachen",
    ),
    downloads([
      [
        "Mitgliedsantrag",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_wuerzburg/Antrag%20auf%20Mitgliedschaft%20RCDS.pdf",
      ],
    ]),
  ]),
  page("/aktuelles", "Aktuelles und Termine", [
    text(
      '<p>Die nächsten Treffen kündigen wir auf <a href="https://www.instagram.com/rcdswuerzburg/">Instagram</a> an.</p>',
    ),
    list("events", "Termine"),
  ]),
  page("/hochschulwahl", "Hochschulpolitik an der JMU", [
    text(
      "<p>Die studentischen Vertreter wirken über das Parlament, den Senat und den Universitätsrat an Entscheidungen der Universität mit.</p>",
    ),
    text(
      "<p>Im Parlament treffen sich die gewählten Vertreter und beraten über studentische Anliegen. Im Senat wirken Studierende auch an Beschlüssen zu Studium und Lehre mit.</p>",
      "Parlament und Senat",
    ),
    cards([
      ["Unser Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ]),
  ]),
];
