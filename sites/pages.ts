import type { DemoPageData } from "@rcds/components";
import type { PageSnapshot } from "@rcds/contracts";
import { chapters } from "./chapters";
import { domains, type SiteId } from "./domains";
import { cards, form, list, page, photo, text } from "./content";
import { augsburg } from "./augsburg";
import { bamberg } from "./bamberg";
import { bayern } from "./bayern";
import { bayreuth } from "./bayreuth";
import { eichstaett } from "./eichstaett";
import { erlangen } from "./erlangen";
import { lmu } from "./lmu";
import { nuernberg } from "./nuernberg";
import { passau } from "./passau";
import { regensburg } from "./regensburg";
import { tum } from "./tum";
import { wuerzburg } from "./wuerzburg";

const chapterIds = (Object.keys(domains) as SiteId[]).filter(
  (id) => id !== "bayern",
);
const directory = page("/hochschulgruppen", "Hochschulgruppen", [
  text(
    "<p>Wähle deinen Studienort. Wenn deine Hochschule fehlt, hilft dir der <a href='/kontakt'>Landesverband</a> weiter.</p>",
  ),
  cards(
    chapterIds.map((id) => [
      "RCDS " + chapters[id].label,
      "https://" + domains[id] + "/",
      chapters[id].university,
      id,
    ]),
    "Zur Hochschulgruppe",
  ),
]);

const pagesBySite: Record<SiteId, PageSnapshot<DemoPageData>[]> = {
  bayern: [directory, ...bayern],
  augsburg,
  bamberg,
  bayreuth,
  eichstaett,
  erlangen,
  hfp: [],
  lmu,
  nuernberg,
  passau,
  regensburg,
  tum,
  wuerzburg,
};

function home(id: SiteId) {
  const chapter = chapters[id];
  const intro = text(
    "<p>" + chapter.intro + "</p>",
    id === "bayern"
      ? "Ring Christlich-Demokratischer Studenten"
      : chapter.university,
  );
  if (id === "bayern")
    return page("/", "RCDS Bayern", [
      intro,
      photo(id),
      cards([
        [
          "Hochschulgruppen",
          "/hochschulgruppen",
          "Finde deine Gruppe an einem von zwölf Standorten.",
        ],
        ["Termine", "/termine", "Alle Tagungen und Reisen des Landesverbands."],
        [
          "Mitglied werden",
          "/werde-mitglied",
          "Engagiere dich an deiner Hochschule.",
        ],
      ]),
      list("press", "Aktuelle Pressemitteilungen", 3),
      list("topics", "Unsere Positionen", 3),
      list("events", "Termine", 3),
    ]);
  const destinations = chapter.tabs
    .filter(([, href]) => href !== "/")
    .slice(0, 3);
  return page("/", "RCDS " + chapter.label, [
    intro,
    photo(id),
    cards(destinations.map(([label, href]) => [label, href])),
    ...(id === "bayreuth" || id === "erlangen"
      ? [list("reports", "Aktuelles", 3)]
      : []),
    ...(id === "hfp" ? [form("contact", { heading: "Schreib uns" })] : []),
  ]);
}

export function sitePages(id: SiteId) {
  const {
    label,
    email,
    address,
    social,
    association,
    register,
    representative,
  } = chapters[id];
  const mail = '<a href="mailto:' + email + '">' + email + "</a>";
  const contact =
    "<p>" +
    (association ?? "RCDS " + label) +
    "<br>" +
    address.join("<br>") +
    "</p><p>" +
    mail +
    "</p>";
  const chapterLink =
    id === "bayern"
      ? ""
      : '<p><a href="https://' +
        domains.bayern +
        '/">RCDS Bayern</a> · <a href="https://' +
        domains.bayern +
        '/hochschulgruppen/">Alle Hochschulgruppen</a></p>';
  return [
    home(id),
    ...pagesBySite[id],
    page("/kontakt", "Kontakt", [
      text(
        contact +
          (social.length ? "<p>" + social.join(" · ") + "</p>" : "") +
          chapterLink,
      ),
      form("contact", { heading: "Nachricht an den RCDS " + label }),
    ]),
    page("/impressum", "Impressum", [
      text(contact, "Anbieter und Kontakt"),
      ...(representative
        ? [
            text(
              "<p>" + representative + "</p>",
              "Vertretung und redaktionelle Verantwortung",
            ),
          ]
        : []),
      ...(register ? [text("<p>" + register + "</p>", "Vereinsregister")] : []),
    ]),
    page("/datenschutz", "Datenschutz", [
      text(
        "<p>Bei Fragen zur Verarbeitung deiner Daten oder für Auskünfte erreichst du den RCDS " +
          label +
          " unter " +
          mail +
          ".</p>",
        "Kontakt",
      ),
      text(
        "<p>Die Suche filtert die Seiten dieses Internetauftritts in deinem Browser. Der Suchbegriff steht in der aufgerufenen Webadresse. Wenn du einem externen Link folgst, gelten die Datenschutzhinweise des jeweiligen Anbieters.</p>",
        "Suche und externe Links",
      ),
      text(
        "<p>Die Formularvorschau übermittelt keine Angaben. Wenn du uns per E-Mail kontaktierst, erhalten wir deine Adresse und den Inhalt deiner Nachricht, um deine Anfrage zu bearbeiten.</p>",
        "Anfragen",
      ),
      text(
        "<p>Du kannst Auskunft über deine personenbezogenen Daten und die Berichtigung falscher Angaben verlangen. Je nach Rechtsgrundlage kannst du der Verarbeitung widersprechen, sie einschränken lassen oder die Löschung und Übertragung deiner Daten verlangen. Eine Einwilligung kannst du für die Zukunft widerrufen. Du kannst dich auch an eine Datenschutzaufsichtsbehörde wenden.</p>",
        "Deine Rechte",
      ),
    ]),
  ];
}
