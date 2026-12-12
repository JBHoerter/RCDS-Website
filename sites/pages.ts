import type { DemoPageData } from "@rcds/components";
import type { PageSnapshot } from "@rcds/contracts";
import { chapters } from "./chapters";
import { domains, type SiteId } from "./domains";
import { cards, form, page, photos, text } from "./content";
import { home } from "./home";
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
const directory = page("/hochschulgruppen", "Die Hochschulgruppen", [
  text(
    "<p>Der RCDS in Bayern e.V. ist durch seine Hochschulgruppen, die als eigenständige Vereine organisiert sind, an allen großen bayerischen Universitäten vertreten. Die Gruppen engagieren sich in den universitären Gremien und bieten ein breites Angebot an Veranstaltungen und Unterstützung für ihre Mitglieder.</p><p>Unten findet Ihr unsere zwölf bayerischen Hochschulgruppen und deren Kontaktmöglichkeiten. Wenn es an Eurer Hochschule noch keinen RCDS gibt, meldet Euch einfach <a href='/kontakt'>direkt bei uns</a>!</p>",
  ),
  photos("Hochschulgruppen in Bayern", "/bayern/hochschulgruppen-1.webp"),
  cards(
    chapterIds.map((id) => [
      "RCDS " + chapters[id].label,
      "https://" + domains[id] + "/",
      chapters[id].university,
      "/standorte/" + id + ".webp",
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
    '<p><a href="https://' +
    domains.bayern +
    '/">RCDS Bayern</a> · <a href="https://' +
    domains.bayern +
    '/hochschulgruppen/">Alle Hochschulgruppen</a></p>';
  return [
    home[id],
    ...pagesBySite[id],
    id === "bayern"
      ? page("/kontakt", "Wir hören Euch zu!", [
          text(
            '<p>Der RCDS in Bayern e.V. engagiert sich für die Belange der bayerischen Studenten. Durch unsere Strukturierung, mit einzelnen <a href="/hochschulgruppen">Hochschulgruppen</a> vor Ort, uns als Landesverband und einem <a href="https://www.rcds.de/">Bundesverband</a> können wir mit maximaler Stärke für Eure Interessen eintreten, um unsere Hochschulen zukunftsfähig und so studentenfreundlich wie nur möglich zu machen.</p>' +
              `<p>Ihr möchtet mit uns in Kontakt treten, diskutieren oder mitmachen? Dann meldet Euch einfach per <a href="mailto:${email}">Mail</a>, ` +
              social
                .filter(
                  ({ label }) => label === "Facebook" || label === "Instagram",
                )
                .map(({ label, url }) => `<a href="${url}">${label}</a>`)
                .join(", ") +
              " oder direkt über unser Kontaktformular unten.</p>" +
              "<p>Wir freuen uns auf den Austausch mit Euch!</p>",
          ),
          photos("Kontakt · RCDS Bayern", "/bayern/kontakt-1.webp"),
          form("contact", { heading: "Kontaktformular" }),
        ])
      : page("/kontakt", "Kontakt", [
          text(
            contact +
              (social.length
                ? "<p>" +
                  social
                    .map(
                      ({ label, url }) =>
                        '<a href="' + url + '">' + label + "</a>",
                    )
                    .join(" · ") +
                  "</p>"
                : "") +
              chapterLink,
          ),
          ...(id === "erlangen"
            ? [photos("Kontakt · RCDS " + label, "/" + id + "/kontakt-1.webp")]
            : []),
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
