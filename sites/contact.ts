import { chapters } from "./chapters";
import { downloads, form, page, photos, text } from "./content";
import type { SiteId } from "./domains";

function contact(
  title: string,
  body: string,
  ...extra: ReturnType<typeof text>[]
) {
  return page("/kontakt", title, [
    text(body),
    ...extra,
    form("contact", { heading: "Kontaktformular" }),
  ]);
}

export function chapterContact(id: Exclude<SiteId, "bayern">) {
  const { email, social } = chapters[id];
  const mail = (label = email) => `<a href="mailto:${email}">${label}</a>`;
  function network(name: string, label = name) {
    const link = social.find((entry) => entry.label === name);
    return link ? `<a href="${link.url}">${label}</a>` : label;
  }
  const facebook = network("Facebook");
  const instagram = network("Instagram");

  switch (id) {
    case "augsburg":
      return contact(
        "Kontakt",
        "<p>Du interessierst Dich für den RCDS? Dann komm am besten zu einer unserer Veranstaltungen oder zu unserem Stammtisch. Wir treffen uns dienstags um 19:00 Uhr. Den nächsten Termin und den Treffpunkt veröffentlichen wir auf unseren Social-Media-Kanälen.</p>" +
          "<p>Falls du Fragen hast, kannst Du Dich auch einfach über Facebook, Instagram oder per Mail melden.</p>" +
          `<p>E-Mail: ${mail()}</p><p>Facebook: ${network("Facebook", "@RCDS Augsburg")}</p><p>Instagram: ${network("Instagram", "@rcds_augsburg")}</p>`,
      );
    case "bamberg":
      return contact(
        "Kontakt",
        "<p>Nutzt einfach das untenstehende Kontaktformular oder besucht uns auf Social-Media:</p>",
        text(
          `<p>${network("Instagram", "Hier gehts zu Instagram")}</p>`,
          "RCDS Bamberg bei Instagram",
        ),
        text(
          `<p>${network("Facebook", "Hier gehts zu Facebook")}</p>`,
          "RCDS Bamberg bei Facebook",
        ),
      );
    case "bayreuth":
      return contact(
        "Wir sind für Dich da!",
        "<p>Der RCDS Bayreuth e.V. engagiert sich für seine Mitglieder, ist aber auch auf die Unterstützung seiner Mitglieder und aller weiterer Studenten angewiesen.</p>" +
          `<p>Du willst mitmachen? Du hast eine Nachricht für uns? Dir ist ein Fehler aufgefallen? Dann meldet Euch einfach per ${mail("Mail")}, ${facebook}, ${instagram} oder unser Kontaktformular unten auf dieser Website.</p>` +
          "<p>Wir freuen uns auf den Austausch mit Dir!</p>",
      );
    case "eichstaett":
      return contact(
        "Social Media",
        "<p>Wenn Interesse besteht mitzumachen, du uns Anregungen, Lob, Kritik oder anderes für dich Wichtiges mitteilen möchtest, dann kontaktiere uns gerne.</p>" +
          "<p>Zudem kannst du uns natürlich auf den üblichen Social-Media-Kanälen finden.</p>" +
          `<p>Das ist zum einen ${instagram}.</p><p>Und zum anderen ${facebook}.</p>`,
      );
    case "erlangen":
      return contact(
        "Kontakt",
        "<p>Du interessierst Dich für den RCDS? Dann komm am besten auf einer unserer zahlreichen Veranstaltungen oder an unserem wöchentlichen Stammtisch, jeden Dienstag um 20 Uhr bei uns im Adenauer-Haus, vorbei.</p>" +
          `<p>Ihr möchtet mit uns in Kontakt treten, diskutieren oder mitmachen? Dann meldet Euch einfach per ${mail("Mail")}, ${facebook}, ${instagram} oder unser Kontaktformular unten auf dieser Website.</p>` +
          "<p>Wir freuen uns auf den Austausch mit Euch!</p>",
        photos("Kontakt · RCDS Erlangen", "/erlangen/kontakt-1.webp"),
      );
    case "hfp":
      return contact(
        "Kontakt",
        "<p>Ihr studiert an der Hochschule für Politik München und möchtet Euch auch in diesem Zusammenhang politisch betätigen, Anschluss finden oder einfach nur ein paar Tipps zum Studium? Dann meldet Euch gerne bei uns und wir kommen miteinander ins Gespräch.</p>" +
          `<p>${mail()} · ${facebook} · ${instagram}</p>`,
      );
    case "lmu":
      return contact(
        "Kontakt",
        '<p>Dein Interesse ist geweckt? Dann kontaktiere uns gerne auf <a href="mailto:rcds.lmu@gmail.com">rcds.lmu@gmail.com</a> oder tritt uns direkt über folgenden Link bei: <a href="/mitglied-werden">Werde Mitglied</a>.</p>' +
          `<p>Einen Einblick in aktuelle Aktivitäten erhältst du zudem auf Instagram ${network("Instagram", "@rcds.lmu")}.</p>`,
      );
    case "nuernberg":
      return contact(
        "Kontakt:",
        `<p>Hast du Fragen an uns oder interessierst du dich für den RCDS Nürnberg, dann komm am besten in unser Büro an der Wiso im Raum 2.228 oder schreibe uns eine Email an ${mail()}.</p>` +
          `<p>Möchtest du keine Veranstaltung von uns verpassen, dann folge uns auf ${facebook} und ${instagram}.</p>` +
          '<p>Solltest du dich bereits für eine Mitgliedschaft entschieden haben, kannst du das Beitrittsformular ausfüllen und uns per Mail (<a href="mailto:wiso-rcdsnuernberg@fau.de">wiso-rcdsnuernberg@fau.de</a>) zusenden.</p>',
        downloads([
          [
            "Beitrittserklärung RCDS Nürnberg",
            "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_nuernberg/Beitrittserkl%C3%A4rung_RCDS_N%C3%BCrnberg.pdf",
          ],
        ]),
      );
    case "passau":
      return contact(
        "Kontakt",
        "<p>Wir freuen uns über jede Kontaktanfrage und stehen euch für alle Fragen immer gerne zur Verfügung!</p>" +
          `<p>Schreib uns doch auf einem unserer sozialen Netzwerke:</p><p>${facebook} · ${instagram}</p>` +
          `<p>Oder auch per E-Mail: ${mail()}</p>` +
          "<p>Alternativ kannst du auch das Kontaktformular unten auf dieser Website ausfüllen.</p><p>Wir freuen uns auf deine Nachricht!</p>",
      );
    case "regensburg":
      return contact(
        "Wie ihr uns erreichen könnt",
        "<p>Wenn ihr eine Anfrage habt, euch Fragen auf den Nägeln brennen oder wenn ihr sonst Kontakt mit uns aufnehmen wollt, habt ihr viele Möglichkeiten!</p>" +
          `<p>Besucht uns einfach unter:</p><p>${facebook}</p><p>${instagram}</p><p>Und schreibt uns dort!</p>` +
          `<p>Oder schickt uns einfach eine Mail an ${mail()}!</p>`,
      );
    case "tum":
      return contact(
        "Kontakt",
        `<p>Schreib uns einfach unter: ${mail()}</p><p>Alternativ per Nachricht über ${facebook} oder ${instagram}.</p>`,
      );
    case "wuerzburg":
      return contact(
        "Kontakt",
        "<p>Du hast Lust auf diesen politischen Austausch, deine eigenen Ideen einzubringen und damit die Hochschulpolitik aktiv mitzugestalten? Dann schau gerne bei uns vorbei. Wir freuen uns auf dich!</p>" +
          `<p>${mail()} · ${facebook} · ${instagram}</p>`,
      );
  }
}
