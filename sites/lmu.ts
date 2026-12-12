import { page, text, cards, downloads, profiles } from "./content";

// Show the complete election posters, including list numbers and positions.
function candidates(people: Parameters<typeof profiles>[0]) {
  return {
    type: "People",
    props: { id: "", layout: "profile", heading: "", people },
  } as const;
}

export const lmu = [
  page("/unser-vorstand", "Der Vorstand und seine Mitglieder", [
    profiles([
      {
        personId: "",
        name: "Maja Bergemann",
        image: "/lmu/maja-bergemann.webp",
        role: "Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p>" +
          "<p><strong>Semester:</strong> 8. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Repräsentation nach außen, gewähltes Mitglied der Fachschaft Jura</p>",
      },
      {
        personId: "",
        name: "Paul Schondelmaier",
        image: "/lmu/paul-schondelmaier.webp",
        role: "stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p>" +
          "<p><strong>Semester:</strong> 8. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> inhaltliche Arbeit</p>",
      },
      {
        personId: "",
        name: "Lily Schäuble",
        image: "/lmu/lily-schaeuble.webp",
        role: "Stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Semester:</strong> 6. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Veranstaltungsplanung</p>",
      },
      {
        personId: "",
        name: "Emma Harrs",
        image: "/lmu/emma-harrs.webp",
        role: "Schatzmeister",
        biography:
          "<p><strong>Studiengang:</strong> Elitestudiengang Osteuropastudien</p>" +
          "<p><strong>Semester:</strong> 2. Mastersemester</p>" +
          "<p><strong>Aufgaben:</strong> Finanzen</p>",
      },
      {
        personId: "",
        name: "Laurenz Hirsch",
        image: "/lmu/laurenz-hirsch.webp",
        role: "Schriftführer",
        biography:
          "<p><strong>Studiengang:</strong> Politikwissenschaften</p>" +
          "<p><strong>Semester:</strong> 8. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Schriftführer</p>",
      },
      {
        personId: "",
        name: "Noah Lustermann",
        image: "/lmu/noah-lustermann.webp",
        role: "Geschäftsführer",
        biography:
          "<p><strong>Studiengang:</strong> VWL</p>" +
          "<p><strong>Semester:</strong> 4. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Steuern von Abläufen und Repräsentant für die Hochschulwahlen für VWL</p>",
      },
      {
        personId: "",
        name: "Luca Kreger",
        image: "/lmu/luca-kreger.webp",
        role: "Beisitzer",
        biography:
          "<p><strong>Studiengang:</strong> BWL / Politikwissenschaften</p>" +
          "<p><strong>Semester:</strong> 8. Fachsemester / 3. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Beratung als ehemaliger Vorsitzender, stellvertretender Landesvorsitzender des RCDS Bayern</p>",
      },
      {
        personId: "",
        name: "Charlotte Söhnchen",
        image: "/lmu/charlotte-soehnchen.webp",
        role: "Beisitzer",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p>" +
          "<p><strong>Semester:</strong> 4. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Website</p>",
      },
      {
        personId: "",
        name: "Alexander Löher",
        image: "/lmu/alexander-loeher.webp",
        role: "Beisitzer",
        biography:
          "<p><strong>Studiengang:</strong> Politikwissenschaft</p>" +
          "<p><strong>Fachsemester:</strong> 6. Semester</p>" +
          "<p><strong>Aufgaben:</strong> Pressereferent</p>",
      },
      {
        personId: "",
        name: "Joseph Brömel",
        image: "/lmu/joseph-broemel.webp",
        role: "stellvertretender Geschäftsführer",
        biography:
          "<p><strong>Studiengang:</strong> Elitestudiengang Osteuropastudien</p>" +
          "<p><strong>Semester:</strong> 2. Mastersemester</p>" +
          "<p><strong>Aufgaben:</strong> Veranstaltungsplanung</p>",
      },
      {
        personId: "",
        name: "Jonas Simon",
        image: "/lmu/jonas-simon.webp",
        role: "Beisitzer",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p>" +
          "<p><strong>Semester:</strong> 6. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Mitgliederverwaltung</p>",
      },
      {
        personId: "",
        name: "Vitus Schauer",
        image: "/lmu/vitus-schauer.webp",
        role: "kooptiertes Vorstandsmitglied",
        biography:
          "<p><strong>Studiengang:</strong> Politikwissenschaft</p>" +
          "<p><strong>Semester:</strong> 2. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Repräsentant des RCDS für Politikwissenschaften bei den Hochschulwahlen 2026</p>",
      },
      {
        personId: "",
        name: "Ilayda Aba",
        image: "/lmu/ilayda-aba.webp",
        role: "kooptiertes Vorstandsmitglied",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p>" +
          "<p><strong>Semester:</strong> 2. Fachsemester</p>" +
          "<p><strong>Aufgaben:</strong> Mitverantwortung der Social Media Kanäle</p>",
      },
    ]),
  ]),
  page("/hochschulwahl", "Hochschulwahlen 2026", [
    text(
      "<p>Am 16. Juni, 12:00 Uhr - 18. Juni, 12:00 Uhr findet die Hochschulwahl 2026 statt! Wähle jetzt die Vertreter des RCDS an der LMU e.V. in deine Fachschaft.</p>",
    ),
    cards([
      ["Unsere Kandidaten", "/hochschulwahl/liste-jura"],
      ["Wahlprogramm", "/hochschulwahl/wahlprogramm"],
    ]),
  ]),
  page("/hochschulwahl/liste-jura", "Kandidaten", [
    text(
      "<p>lerne jetzt unsere Kandidaten kennen. Der RCDS an der LMU e.V. tritt dieses Jahr bei 6. Fachschaften an.</p>",
    ),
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
      candidates([
        {
          personId: "",
          name: "Patrick Kerr",
          image: "/lmu/wahl-patrick-kerr.webp",
          role: "Betriebswirtschaft",
          term: "Liste 1, Platz 1",
          biography:
            "<p>Servus zusammen, ich heiße Patrick Kerr, bin 21 Jahre alt und studiere BWL im 4. Semester.</p>" +
            "<p>Ich kandidiere, weil ich das Potenzial sehe, noch mehr aus unserer Fakultät zu machen. Mir ist vor allem die Klimaanlage wichtig, damit man auch im Sommer effektiv lernen kann und dadurch mehr Zeit für den Englischen Garten oder Ähnliches hat.</p>" +
            "<p>Mein Tipp für alle BWLer ist es, immer eine Badehose dabei zu haben, damit man immer für den Eisbach bereit ist.</p>",
        },
        {
          personId: "",
          name: "Tim Geiselmann",
          image: "/lmu/wahl-tim-geiselmann.webp",
          role: "Betriebswirtschaft",
          term: "Liste 1, Platz 2",
          biography:
            "<p><strong>Name:</strong> Tim Geiselmann</p>" +
            "<p><strong>Studiengang:</strong> Betriebswirtschaftslehre</p>" +
            "<p><strong>Semester:</strong> 2. Semester</p>",
        },
      ]),
    ],
  ),
  page("/hochschulwahl/liste-jura/liste-geschichte", "Liste Geschichte", [
    candidates([
      {
        personId: "",
        name: "Oliver Kohorst",
        image: "/lmu/wahl-oliver-kohorst.webp",
        role: "Geschichte",
        term: "Liste 1, Platz 1",
        biography:
          "<p><strong>Name:</strong> Oliver Kohorst</p>" +
          "<p><strong>Studiengang:</strong> Geschichte</p>" +
          "<p><strong>Semester:</strong> 2. Semester</p>",
      },
      {
        personId: "",
        name: "Patrick Niebuhr",
        image: "/lmu/wahl-patrick-niebuhr.webp",
        role: "Geschichte",
        term: "Liste 1, Platz 2",
        biography:
          "<p>Hallo, mein Name ist Patrick Niebuhr, ich bin 20 Jahre alt und im 4. Semester. Ich studiere Geschichte im Hauptfach und Politikwissenschaften im Nebenfach.</p>" +
          "<p>Mein Lieblingsort an der Uni ist: GSI, denn sollte die VL langweilig sein, kann man im Biergarten vorbeischauen oder in die Mensa, denn dort trifft man meist Freunde, die etwas anderes studieren.</p>" +
          "<p>Ich möchte kandidieren, um für eine Verbesserung der Situation in der Fachbibliothek Geschichte „Historicum“ zu sorgen.</p>",
      },
      {
        personId: "",
        name: "Emma Harrs",
        image: "/lmu/wahl-emma-harrs.webp",
        role: "Geschichte",
        term: "Liste 1, Platz 3",
        biography:
          "<p>Servus zusammen! Mein Name ist Emma Harrs, ich bin 25 Jahre alt und studiere den Elitestudiengang Osteuropastudien im vierten Master-Semester.</p>" +
          "<p>Im Hochschulwahlkampf trete ich für den RCDS an, um mich gegen Extremismus an der LMU einzusetzen und um für euch den Traum von längeren Mensa- und Bib-Öffnungszeiten zu verwirklichen.</p>" +
          "<p>Mein Tipp fürs Studium ist, das breite Fächerangebot zu nutzen und sich durch Sprachkurse und den Besuch von Vorlesungen außerhalb des eigenen Fachbereichs weiterzubilden.</p>",
      },
      {
        personId: "",
        name: "Joseph Brömel",
        image: "/lmu/wahl-joseph-broemel.webp",
        role: "Geschichte",
        term: "Liste 1, Platz 4",
        biography:
          "<p><strong>Name:</strong> Joseph Brömel</p>" +
          "<p><strong>Studiengang:</strong> Osteuropastudien</p>" +
          "<p><strong>Semester:</strong> 4. Semester (im Master)</p>",
      },
    ]),
  ]),
  page("/hochschulwahl/liste-jura/liste-jura", "Liste Jura", [
    candidates([
      {
        personId: "",
        name: "Charlotte Söhnchen",
        image: "/lmu/wahl-charlotte-soehnchen.webp",
        role: "Jura",
        term: "Liste 1, Platz 1",
        biography:
          "<p>Hallo, ich bin Charlotte, 21 Jahre alt und studiere Jura im 4. Semester.</p>" +
          "<p>Ich kandidiere, weil ich mich für die Interessen der Studierenden einsetzen und unsere Anliegen gegenüber der Universität vertreten möchte. Besonders wichtig ist mir, dass für den Zweitversuch im Staatsexamen keine zusätzlichen Gebühren erhoben werden. Ein zweiter Versuch sollte allen offenstehen und nicht durch finanzielle Belastungen erschwert werden.</p>" +
          "<p>Mein Lieblingsort an der Uni ist der Hinterhof beim Rückgebäude in der Ludwigsstraße. Dort kann man zwischen Vorlesungen kurz entspannen, frische Luft schnappen oder einfach mal dem Uni-Alltag entkommen.</p>" +
          "<p>Ich freue mich darauf, mich für euch und eure Anliegen einzusetzen!</p>",
      },
      {
        personId: "",
        name: "Lily Schäuble",
        image: "/lmu/wahl-lily-schaeuble.webp",
        role: "Jura",
        term: "Liste 1, Platz 2",
        biography:
          "<p>Hey, ich bin Lily, 20 Jahre alt und studiere Jura im sechsten Semester. Ich kandidiere, um mich im Fakultätsrat oder Konvent für eure Interessen einzusetzen. Insbesondere ist mir wichtig, dass keine Gebühren für den Zweitversuch im Staatsexamen erhoben werden. Eine Flexibilisierung der Praktikumszeiten halte ich ebenfalls für überfällig und sinnvoll.</p>" +
          "<p>Mein Lieblingsort an der Uni ist der Englische Garten.</p>" +
          "<p>Vielen Dank für eure Unterstützung und eure Stimme!</p>",
      },
      {
        personId: "",
        name: "Ilayda Aba",
        image: "/lmu/wahl-ilayda-aba.webp",
        role: "Jura",
        term: "Liste 1, Platz 3",
        biography:
          "<p>Servus, ich bin Ilayda, 20 Jahre alt und studiere Jura im 2. Fachsemester an der LMU.</p>" +
          "<p>Ich trete an, um die Anliegen unserer Studierendenschaft mit einer konservativen, wertefundierten Basis zu unterstützen. Vor allem in der jetzigen Studienlandschaft setze ich mich aus tiefster Überzeugung gegen jegliche Form von Hetze sowie Antisemitismus und für die engagierte Verteidigung unserer freiheitlich-demokratischen Werte auf dem Campus ein.</p>" +
          "<p>Mein absoluter Lieblingsort an der Uni ist das geschichtsträchtige Hauptgebäude, das einen auf Schritt und Tritt an die historische Bedeutung unserer Universität erinnert. Für den perfekten Uni-Alltag ist mein persönlicher Geheimtipp die Primo Bar in der Juristischen Fakultät – der ideale Ort für einen guten Kaffee.</p>",
      },
    ]),
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "Weitere Kandidaten im Überblick:",
        body:
          "<p>Listenplatz 4: Jonas Simon</p>" +
          "<p>Listenplatz 5: Philipp Schombacher</p>" +
          "<p>Listenplatz 6: Maja Bergemann</p>" +
          "<p>Listenplatz 7: Paul Schondelmaier</p>" +
          "<p>Listenplatz 8: Jonas Merkens</p>" +
          "<p>Listenplatz 9: Ari Liahovski</p>" +
          "<p>Listenplatz 10: Martin Aßner</p>" +
          "<p>Listenplatz 11: Lai Long Shing Harris</p>" +
          "<p>Listenplatz 12: Julia Wunsch</p>" +
          "<p>Listenplatz 13: Erik Schiefele</p>" +
          "<p>Listenplatz 14: Adele Hammerl</p>" +
          "<p>Listenplatz 15: Luis Hettrich</p>" +
          "<p>Listenplatz 16: Ludwig Hanselmaier</p>" +
          "<p>Listenplatz 17: Elisabeth Hege</p>",
        illustration: {
          src: "/lmu/liste-jura-4.webp",
          alt: "Wahlliste Jura für die Hochschulwahlen 2026",
        },
      },
    },
  ]),
  page("/hochschulwahl/liste-jura/liste-medizin", "Liste Medizin", [
    candidates([
      {
        personId: "",
        name: "Lionel Schindler",
        image: "/lmu/wahl-lionel-schindler.webp",
        role: "Medizin",
        term: "Liste 1, Platz 1",
        biography:
          "<p>Servus, ich bin Lionel, bin 20 Jahre alt und studiere im 4. Semester Humanmedizin an der LMU und ich kandidiere als Fachschaftsvertreter bei den nächsten Hochschulwahlen.</p>" +
          "<p>Der Punkt, der mir besonders wichtig ist, ist eine Neuregelung und eine Verbesserung der Fehlzeitenregelung im PJ von insgesamt 30 Tagen. Mein Vorschlag wäre frei einteilbare Studientage, die gezielt zur Vorbereitung auf das Dritte Staatsexamen genutzt werden können. Derzeit ist es nämlich noch so, dass man sich im PJ überlegen muss, ob man krank in die Klinik kommt, um keinen Fehltag nehmen zu müssen, da man sonst weniger Zeit für die Vorbereitung auf das Staatsexamen hat. Mit Studientagen zur gezielten Vorbereitung hätte man weniger Sorgen bezüglich Fehlzeiten wegen Krankheit oder man könnte auch mal eine kurze Auszeit nehmen.</p>" +
          "<p>Noch ein Tipp, den ich habe: Die LMU hat vor allem in der Medizin wirklich coole Sachen neben dem Studium wie das Forschungsmodul oder Laparoskopiekurse in der Kinderchirurgie. Also überlegt, wenn ihr Zeit habt, ob ihr mal bei so einem Kurs vorbeischaut. Und wenn ihr das Forschungsmodul macht, könnt ihr euch auch das OZS sparen.</p>",
      },
    ]),
  ]),
  page(
    "/hochschulwahl/liste-jura/liste-politikwissenschaft",
    "Liste Politikwissenschaft",
    [
      candidates([
        {
          personId: "",
          name: "Vitus Schauer",
          image: "/lmu/wahl-vitus-schauer.webp",
          role: "Politikwissenschaft",
          term: "Liste 2, Platz 1",
          biography:
            "<p>Servus! Ich bin Vitus Schauer, 20 Jahre alt, und studiere Politikwissenschaft im 4. Semester. In meinen Augen bietet das Studium an der LMU enorme Chancen für die Zukunft, allerdings gibt es auch einiges, was man verbessern kann. So setze ich mich u.a. für fakultätsübergreifende Seminare ein, um den Querschnittscharakter der PoWi auch wirklich zu lernen.</p>" +
            "<p>Mein Geheimtipp bei überfüllten Bibs während der Klausurenphase sind leere Seminarräume.</p>",
        },
        {
          personId: "",
          name: "Anna Bentele",
          image: "/lmu/wahl-anna-bentele.webp",
          role: "Politikwissenschaft",
          term: "Liste 2, Platz 2",
          biography:
            "<p>Ich bin Anna Bentele, 21 Jahre alt und studiere im 2. Semester Politikwissenschaft an unserer schönen LMU.</p>" +
            "<p>Politikwissenschaft zu studieren bedeutet für mich nicht nur theoretisch zu analysieren, sondern auch praktisch mitzugestalten. An den Universitäten wird die Nähe zur Praxis meiner Meinung nach immer wichtiger und dafür setze ich mich ein.</p>" +
            "<p>Deshalb liegt mir besonders unsere Forderung zu mehr Praxisnähe in dem recht theoriebasierten Politikstudium am Herzen. Der praktische Bezug soll durch beispielsweise mehr Expertenseminare aus Bereichen wie NGOs, Journalismus oder Politikberatung gewährleistet werden.</p>" +
            "<p>Besonders im Sommer genieße ich die wunderschöne Lage und die Nähe des Geschwister Scholl Instituts zum Englischen Garten. Das ist für mich der perfekte place to be nach einem langen Vorlesungstag, um den Kopf freizubekommen!</p>",
        },
        {
          personId: "",
          name: "Marinus Mundloch",
          image: "/lmu/wahl-marinus-mundloch.webp",
          role: "Politikwissenschaft",
          term: "Liste 2, Platz 3",
          biography:
            "<p>Servus zusammen! Ich bin Marinus Mundloch, 20 Jahre alt und studiere im 2. Semester Politikwissenschaft mit Volkswirtschaftslehre als Nebenfach. Ich kandidiere, weil mich die langsame Fertigstellung des StuCafés im GSi beschäftigt und ich mich dafür einsetzen möchte, dass studentische Anliegen schneller und konsequenter umgesetzt werden. Mein Lieblingsort an der Uni sind die Brunnen vor dem Hauptgebäude – ein perfekter Platz, um kurz durchzuatmen oder sich mit Freundinnen und Freunden zu treffen. Mein Tipp für den Uni-Alltag: Wenn ihr vom GSi ins Hauptgebäude müsst, nehmt den Fußweg statt der Öffis. Der Spaziergang entspannt den Kopf, schafft einen Ausgleich zum Uni-Stress und macht den Weg gleich viel angenehmer. Ich freue mich darauf, mich für eure Interessen einzusetzen!</p>",
        },
      ]),
      {
        type: "TextBlock",
        props: {
          id: "",
          heading: "Weitere Kandidaten im Überblick:",
          body:
            "<p>Listenplatz 4: Aleksandar Radulovic</p>" +
            "<p>Listenplatz 5: Georg von Kotzebue</p>" +
            "<p>Listenplatz 6: Alexander Löhr</p>" +
            "<p>Listenplatz 7: Jonas Hentsch</p>" +
            "<p>Listenplatz 8: Luca Kreger</p>" +
            "<p>Listenplatz 9: Laurenz Hirsch</p>",
          illustration: {
            src: "/lmu/liste-politikwissenschaft-4.webp",
            alt: "Wahlliste Politikwissenschaft für die Hochschulwahlen 2026",
          },
        },
      },
    ],
  ),
  page(
    "/hochschulwahl/liste-jura/liste-volkswirtschaft",
    "Liste Volkswirtschaft",
    [
      candidates([
        {
          personId: "",
          name: "Noah Lustermann",
          image: "/lmu/wahl-noah-lustermann.webp",
          role: "Volkswirtschaft",
          term: "Liste 2, Platz 1",
          biography:
            "<p>Servus, ich bin Noah, 19 Jahre alt, und studiere Volkswirtschaftslehre im 4. Semester. Ich kandidiere, damit größere Räume für Übungen bereitgestellt und mehr Tutorien für die Studierenden angeboten werden.</p>" +
            "<p>Mein Tipp für die Uni: Die beste Toilette gibt's bei der Slavistik.</p>",
        },
        {
          personId: "",
          name: "Felix Mühlhuber",
          image: "/lmu/wahl-felix-muehlhuber.webp",
          role: "Volkswirtschaft",
          term: "Liste 2, Platz 2",
          biography:
            "<p>Hallo, ich bin Felix Mühlhuber, 20 Jahre alt und studiere VWL im vierten Semester.</p>" +
            '<p>Ich kandidiere bei der Hochschulwahl, um ergänzend zur Fachschaft "Wasti" eine andere Perspektive mit einzubringen und die LMU weiter als Top-Uni für Wirtschaftswissenschaften zu entwickeln.</p>' +
            "<p>Mein Geheimtipp als Lernort bei ausgebuchten Bibs sind leere Hörsäle.</p>",
        },
      ]),
    ],
  ),
  page("/hochschulwahl/wahlprogramm", "Wahlprogramm", [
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
  page("/mitglied-werden", "Werde Mitglied!", [
    text(
      "<p><strong>Servus Freunde!</strong></p>" +
        "<p>Wir freuen uns, dass ihr den Weg zu uns gefunden habt. Wir sind der Ring christlich-demokratischer Studenten an der LMU und mit unseren über 140 Mitgliedern setzen wir uns für eine Hochschulpolitik an der LMU ein, welche pragmatisch und praktikabel ist. Digitalisierung, eine reformierte Hochschulverwaltung und mehr Hochschulautonomie sollten eine Selbstverständlichkeit sein - nicht nur an der LMU, sondern auch bayernweit und bundesweit. Über eure Unterstützung würden wir uns freuen, da wir nicht nur durch den gesamten Freistaat verteilt unsere Termine haben, sondern das Vergnügen auch bayernweit genießen - Regensburger Dult, Wiesn-Ausschuss und Winterball in Passau.</p>" +
        "<p>Falls euch das reizt, schreibt uns eine eMail oder auf Insta oder kommt bei uns vorbei. Wir freuen uns auf euch!</p>" +
        '<p>Instagram: rcds.lmu ( <a href="https://www.instagram.com/rcds.lmu/?hl=de">https://www.instagram.com/rcds.lmu/?hl=de</a> )</p>' +
        '<p>E-Mail: <a href="mailto:rcds.lmu@gmail.com">rcds.lmu@gmail.com</a></p>',
    ),
    text(
      "<p><strong>Für Studierende: Werde Mitglied</strong></p>" +
        "<p>Du möchtest dich in der Hochschulpolitik engagieren, neue Kontakte knüpfen und Verantwortung übernehmen? Dann bist du bei uns richtig! Tritt unserem aktiven Studentenverband bei und gestalte mit uns die Zukunft der LMU.</p>" +
        '<p><em><strong><a href="https://www.rcds-bayern.de/Werde-Mitglied/">https://www.rcds-bayern.de/Werde-Mitglied/</a></strong></em></p>',
    ),
    text(
      "<p><strong>Für Alumni und Förderer: Unterstütze uns als Fördermitglied</strong></p>" +
        "<p>Du bist Alumni der LMU oder möchtest uns als Sponsor und Wegbegleiter langfristig unterstützen? Wir suchen engagierte Persönlichkeiten, die an unsere Arbeit glauben und sie ermöglichen. Als Fördermitglied bleibst du mit deiner Alma Mater verbunden und hilfst uns, eine neue Generation von Führungspersönlichkeiten zu prägen.</p>" +
        '<p>Bitte sende deinen ausgefüllten Mitgliedsantrag per E-Mail an: <a href="mailto:rcds.lmu@gmail.com">rcds.lmu@gmail.com</a></p>',
    ),
    downloads(
      [
        [
          "Antrag auf Fördermitgliedschaft",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_lmu/Antrag%20auf%20F%C3%B6rdermitgliedschaft%20.pdf",
        ],
      ],
      "Antrag auf Fördermitgliedschaft",
    ),
  ]),
  page("/wir-ueber-uns", "Unsere Pressemitteilungen", [
    text(
      "<p><strong>Pressemitteilungen des RCDS LMU</strong></p>" +
        "<p>Der RCDS LMU ist die Stimme Studierender an der Ludwig-Maximilians-Universität München. Mit unseren Pressemitteilungen informieren wir die Öffentlichkeit über aktuelle hochschulpolitische Positionen, Stellungnahmen zu wichtigen Themen und unsere Initiativen für eine lebendige Universität.</p>" +
        "<p>Hier findest du alle aktuellen Pressemitteilungen des RCDS LMU – regelmäßig aktualisiert mit unseren neuesten Statements, Forderungen und Analysen. Wir setzen uns für akademische Exzellenz, Wissenschaftsfreiheit und eine starke Mitsprache der Studierenden ein.</p>" +
        '<p>Du möchtest mehr über unsere Arbeit erfahren? Folge uns auf Instagram <strong><a href="https://www.instagram.com/rcds.lmu/">@rcds.lmu</a></strong> oder kontaktiere uns direkt unter <strong><a href="mailto:rcds.lmu@gmail.com">rcds.lmu@gmail.com</a></strong>.</p>' +
        "<p><strong>Hier sind unsere aktuellen Pressemitteilungen:</strong></p>",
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
