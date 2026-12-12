import { page, text, cards, downloads, profiles } from "./content";

export const lmu = [
  page("/unser-vorstand", "Vorstand", [
    profiles([
      { personId: "", name: "Maja Bergemann", role: "Vorsitzender" },
      {
        personId: "",
        name: "Paul Schondelmaier",
        role: "stellvertretender Vorsitzender",
      },
      {
        personId: "",
        name: "Lily Schäuble",
        role: "Stellvertretender Vorsitzender",
      },
      { personId: "", name: "Emma Harrs", role: "Schatzmeister" },
      { personId: "", name: "Laurenz Hirsch", role: "Schriftführer" },
      { personId: "", name: "Noah Lustermann", role: "Geschäftsführer" },
      { personId: "", name: "Luca Kreger", role: "Beisitzer" },
      { personId: "", name: "Charlotte Söhnchen", role: "Beisitzer" },
      { personId: "", name: "Alexander Löher", role: "Beisitzer" },
      {
        personId: "",
        name: "Joseph Brömel",
        role: "stellvertretender Geschäftsführer",
      },
      { personId: "", name: "Jonas Simon", role: "Beisitzer" },
      {
        personId: "",
        name: "Vitus Schauer",
        role: "kooptiertes Vorstandsmitglied",
      },
      {
        personId: "",
        name: "Ilayda Aba",
        role: "kooptiertes Vorstandsmitglied",
      },
    ]),
  ]),
  page("/hochschulwahl", "Hochschulwahl 2026", [
    text(
      "<p>An der LMU lief die Wahl vom 16. Juni um 12 Uhr bis zum 18. Juni um 12 Uhr. In sechs Fächern traten Kandidaten des RCDS an.</p>",
    ),
    cards([
      ["Unsere Kandidaten", "/hochschulwahl/liste-jura"],
      ["Wahlprogramm", "/hochschulwahl/wahlprogramm"],
    ]),
  ]),
  page("/hochschulwahl/liste-jura", "Unsere Kandidaten", [
    cards([
      [
        "Betriebswirtschaft",
        "/hochschulwahl/liste-jura/liste-betriebswirtschaft",
      ],
      ["Geschichte", "/hochschulwahl/liste-jura/liste-geschichte"],
      ["Jura", "/hochschulwahl/liste-jura/liste-jura"],
      ["Medizin", "/hochschulwahl/liste-jura/liste-medizin"],
      [
        "Politikwissenschaft",
        "/hochschulwahl/liste-jura/liste-politikwissenschaft",
      ],
      ["Volkswirtschaft", "/hochschulwahl/liste-jura/liste-volkswirtschaft"],
    ]),
  ]),
  page(
    "/hochschulwahl/liste-jura/liste-betriebswirtschaft",
    "Liste Betriebswirtschaft",
    [
      profiles([
        { personId: "", name: "Patrick Kerr", role: "Betriebswirtschaft" },
        { personId: "", name: "Tim Geiselmann", role: "Betriebswirtschaft" },
      ]),
    ],
  ),
  page("/hochschulwahl/liste-jura/liste-geschichte", "Liste Geschichte", [
    profiles([
      { personId: "", name: "Oliver Kohorst", role: "Geschichte" },
      { personId: "", name: "Patrick Niebuhr", role: "Geschichte" },
      { personId: "", name: "Emma Harrs", role: "Geschichte" },
      { personId: "", name: "Joseph Brömel", role: "Geschichte" },
    ]),
  ]),
  page("/hochschulwahl/liste-jura/liste-jura", "Liste Jura", [
    profiles([
      { personId: "", name: "Charlotte Söhnchen", role: "Jura" },
      { personId: "", name: "Lily Schäuble", role: "Jura" },
      { personId: "", name: "Ilayda Aba", role: "Jura" },
    ]),
  ]),
  page("/hochschulwahl/liste-jura/liste-medizin", "Liste Medizin", [
    profiles([{ personId: "", name: "Lionel Schindler", role: "Medizin" }]),
  ]),
  page(
    "/hochschulwahl/liste-jura/liste-politikwissenschaft",
    "Liste Politikwissenschaft",
    [
      profiles([
        { personId: "", name: "Vitus Schauer", role: "Politikwissenschaft" },
        { personId: "", name: "Anna Bentele", role: "Politikwissenschaft" },
        { personId: "", name: "Marinus Mundloch", role: "Politikwissenschaft" },
      ]),
    ],
  ),
  page(
    "/hochschulwahl/liste-jura/liste-volkswirtschaft",
    "Liste Volkswirtschaft",
    [
      profiles([
        { personId: "", name: "Noah Lustermann", role: "Volkswirtschaft" },
        { personId: "", name: "Felix Mühlhuber", role: "Volkswirtschaft" },
      ]),
    ],
  ),
  page("/hochschulwahl/wahlprogramm", "Wahlprogramm 2026", [
    downloads([
      [
        "Grundsätzlich RCDS LMU",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/2026/Grunds%C3%A4tzlich%20RCDS%20LMU.pdf",
      ],
      [
        "Wahlprogramm BWL RCDS 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/2026/Wahlprogramm%20BWL%20RCDS%202026.pdf",
      ],
      [
        "Wahlprogramm Geschichte RCDS 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Wahlprogramm%20Geschichte%20RCDS%202026.pdf",
      ],
      [
        "Wahlprogramm Jura RCDS 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/2026/Wahlprogramm%20Jura%20RCDS%202026%20.pdf",
      ],
      [
        "Wahlprogramm Medizin RCDS 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/2026/Wahlprogramm%20Medizin%20RCDS%202026.pdf",
      ],
      [
        "Wahlprogramm POWI RCDS LMU 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/2026/Wahlprogramm%20POWI%20RCDS%20LMU%202026%20.pdf",
      ],
      [
        "Wahlprogramm VWL RCDS 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/2026/Wahlprogramm%20VWL%20RCDS%202026.pdf",
      ],
    ]),
  ]),
  page("/mitglied-werden", "Mitglied werden", [
    text(
      '<p>Studierende können sich über den <a href="https://rcds-bayern.de/werde-mitglied/">Landesverband</a> anmelden. Bei Fragen zur Mitgliedschaft schreib uns über <a href="/kontakt">unsere Kontaktseite</a>.</p>',
    ),
    text(
      "<p>Alumni und Unterstützer können die Arbeit an der LMU mit einer Fördermitgliedschaft begleiten.</p>",
      "Fördermitgliedschaft",
    ),
    downloads([
      [
        "Antrag auf Fördermitgliedschaft",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Antrag%20auf%20F%C3%B6rdermitgliedschaft%20.pdf",
      ],
    ]),
  ]),
  page("/wir-ueber-uns", "Presse", [
    text(
      "<p>Stellungnahmen und Mitteilungen der Hochschulgruppe an der LMU München stehen hier als PDF zur Verfügung.</p>",
    ),
    downloads([
      [
        "Fachschaftsvideo Raphael Klein",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Fachschaftsvideo%20Raphael%20Klein.pdf",
      ],
      [
        "Faire PJ Bezahlung jetzt!",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Faire%20PJ%20Bezahlung%20jetzt%21%20.pdf",
      ],
      [
        "Pressemitteilung des RCDS an der LMU und dem VJSB zum Seminar The Targeting of the Palestinian Academia an der LMU",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Pressemitteilung%20des%20RCDS%20an%20der%20LMU%20und%20dem%20VJSB%20zum%20Seminar%20The%20Targeting%20of%20the%20Palestinian%20Academia%20an%20der%20LMU.pdf",
      ],
      [
        "Pressemitteilung Protestcamp LMU",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Pressemitteilung%20Protestcamp%20LMU.pdf",
      ],
      [
        "Pressemitteilung Studiengebühren",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Pressemitteilung%20Studiengeb%C3%BChren.pdf",
      ],
      [
        "Pressemitteilung zu den Zuständen der Münchner Studentenwohnheime",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Pressemitteilung%20zu%20den%20Zust%C3%A4nden%20der%20M%C3%BCnchner%20Studentenwohnheime.pdf",
      ],
      [
        "Pressemitteilung zum Antrag der CSU Stadtratsfraktion über die Bezahlung des PJ",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Pressemitteilung%20zum%20Antrag%20der%20CSU%20Stadtratsfraktion%20%C3%BCber%20die%20Bezahlung%20des%20PJ%20.pdf",
      ],
    ]),
  ]),
];
