import { photos, page, text, downloads, list, profiles } from "./content";

export const erlangen = [
  page("/vorstand", "Vorstand", [
    photos(
      "Gruppenfoto der Hochschulgruppe · RCDS Erlangen",
      "/erlangen/vorstand-1.webp",
    ),
    profiles([
      {
        personId: "",
        name: "Lukas Jall",
        image: "/erlangen/lukas-jall.webp",
        role: "Vorsitzender",
        email: "vorsitzende@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Maya Djanatliev",
        image: "/erlangen/maya-djanatliev.webp",
        role: "Stellvertretende Vorsitzende",
        email: "stellv@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Maximilian Dirauf",
        image: "/erlangen/maximilian-dirauf.webp",
        role: "Stellvertretender Vorsitzender",
        email: "stellv@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Jakob Stuber",
        image: "/erlangen/jakob-stuber.webp",
        role: "Schatzmeister",
        email: "schatzmeister@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Oliver Lohnert",
        image: "/erlangen/oliver-lohnert.webp",
        role: "Geschäftsführer",
        email: "gf@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Jonas Forster",
        image: "/erlangen/jonas-forster.webp",
        role: "Schriftführer",
        email: "sf@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Jessica Leisner",
        image: "/erlangen/jessica-leisner.webp",
        role: "Referentin für Organisation",
      },
      {
        personId: "",
        name: "Sarah Bezold",
        image: "/erlangen/sarah-bezold.webp",
        role: "Referentin für Social Media",
      },
    ]),
  ]),
  page("/geschichte", "Geschichte", [
    text(
      "<p>1946 wurde die Erlanger Hochschulgruppe erstmals erwähnt. Ein Jahr später schloss sie sich mit den Gruppen in Eichstätt, München und Würzburg zusammen. Damit entstand die Grundlage für den Landesverband.</p>",
    ),
    photos("25 Jahre RCDS Erlangen", "/erlangen/geschichte-1.webp"),
    text(
      '<p>Mehr über diese Zeit erfährst du in der <a href="https://rcds-bayern.de/geschichte-des-rcds/">Geschichte des RCDS Bayern</a>.</p>',
    ),
  ]),
  page("/themen", "Hochschulpolitik an der FAU", [
    text(
      "<p>Unsere Vertreter arbeiten im Konvent, in den Fachschaftsvertretungen und in den Fakultätsräten. Dort setzen wir uns für die direkte Wahl der studentischen Senatoren ein.</p>",
    ),
    photos("Hochschulpolitik", "/erlangen/themen-1.webp"),
    text(
      "<p>Wir möchten, dass die Bibliotheken und Hörsäle flächendeckendes WLAN erhalten. Präsenzveranstaltungen sollen durch digitale Angebote ergänzt werden. Verwaltungswege müssen auch online funktionieren.</p>",
      "Lehre und Verwaltung",
    ),
    text(
      "<p>Längere Öffnungszeiten, auch am Abend, und eine bessere Auswahl in der Mensa sind Ziele unserer Arbeit. Unbenutzte Flächen auf dem Campus sollen wieder begrünt werden.</p>",
      "Alltag auf dem Campus",
    ),
    text(
      "<p>Wir treten für freie Debatten und gegen extremistische Gruppen ein. Die Verwendung geschlechtergerechter Sprache soll freiwillig bleiben.</p>",
      "Wissenschaftsfreiheit",
    ),
  ]),
  page("/aktuelles", "Aktuelles und Termine", [
    text(
      "<p>Während der Vorlesungszeit treffen wir uns dienstags um 20 Uhr im Adenauer-Haus in der Neuen Straße 34. Zum Semesteranfang gehört auch unsere Pre Party.</p>",
    ),
    photos(
      "Veranstaltungen der Hochschulgruppe",
      "/erlangen/aktuelles-1.webp",
      "/erlangen/aktuelles-2.webp",
      "/erlangen/aktuelles-3.webp",
    ),
    list("reports", "Nachrichten"),
    list("events", "Rückblick"),
  ]),
  page(
    "/berichte-details/landtag",
    "Besuch im Bayerischen Landtag",
    [
      text(
        "<p>Zusammen mit der Seniorenunion Erlangen nahm unsere Gruppe an einer Plenarsitzung im Maximilianeum teil. Im Innenministerium sprachen wir anschließend mit Joachim Herrmann über die Landes- und Bundespolitik.</p>",
      ),
    ],
    { collection: "reports", backLink: "/aktuelles" },
  ),
  page(
    "/berichte-details/studenten-stellen-sich-hinter-stefan-mueller",
    "Unterstützung für Stefan Müller",
    [
      text(
        "<p>Die Erlanger Hochschulgruppe hat ihre Position zu Stefan Müller in einer Pressemitteilung veröffentlicht.</p>",
      ),
      downloads([
        [
          "Pressemitteilung zu Stefan Müller",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_erlangen/Pressemitteilungen/Pressemitteilung_Studenten_stellen_sich_hinter_Stefan_Mueller.pdf",
        ],
      ]),
    ],
    { collection: "reports", backLink: "/aktuelles" },
  ),
  page(
    "/aktuelles/events-details/rcds-am-berg-2019",
    "RCDS am Berg",
    [
      text(
        "<p>Zur Erlanger Bergkirchweih lud die Gruppe am Nachmittag zu einem gemeinsamen Besuch ein.</p>",
      ),
      photos("RCDS am Berg 2019", "/erlangen/rcds-am-berg-2019-1.webp"),
    ],
    {
      date: "2019-06-15",
      location: "Erlangen",
      collection: "events",
      backLink: "/aktuelles",
      time: "14:00",
    },
  ),
  page(
    "/berichte-details/rcds-erlangen-begruesst-entscheidung-der-fau-fuer-digitale-hochschulwahlen-und-bedauert-haltung-des-studentischen-konvents",
    "Digitale Hochschulwahlen an der FAU",
    [
      text(
        "<p>Der RCDS Erlangen unterstützt die Entscheidung der Universität, digitale Wahlen zu ermöglichen. Die Gruppe kritisiert die Haltung des studentischen Konvents zu dieser Entscheidung.</p>",
      ),
    ],
    { collection: "reports", date: "2021-02-11", backLink: "/aktuelles" },
  ),
];
