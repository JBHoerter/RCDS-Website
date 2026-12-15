import { columns, page, text, downloads, board } from "./content";

export const wuerzburg = [
  page("/unser-vorstand", "Der Vorstand", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Ein Verein, wie der RCDS Würzburg, lebt von seinen engagierten Mitgliedern. Mit der Lenkung der Geschicke unserer Gruppe ist der Vereinsvorstand betraut.</p>" +
          "<p>Unser Vorstand wird jährlich auf der Mitgliederversammlung gewählt. Er sammelt Ideen, plant Veranstaltungen, organisiert Events, erarbeitet die hochschulpolitischen Standpunkte und vertritt die Interessen des Vereins neben der Hochschule auch auf Landes- und Bundesebene des RCDS.</p>",
        illustration: {
          src: "/wuerzburg/unser-vorstand-1.webp",
          alt: "Logo des RCDS Würzburg mit Festung und Mainbrücke",
        },
      },
    },
    board([
      {
        personId: "",
        name: "Fabian Kotschenreuther",
        image: "/wuerzburg/fabian-kotschenreuther.webp",
        role: "Unser Vorsitzender",
        email: "info@rcds-wuerzburg.de",
      },
      {
        personId: "",
        name: "Senta Ziegler",
        image: "/wuerzburg/senta-ziegler.webp",
        role: "Unsere stv. Vorsitzende",
      },
      {
        personId: "",
        name: "Emilia Rosatti",
        image: "/wuerzburg/emilia-rosatti.webp",
        role: "Unsere stv. Vorsitzende",
      },
      {
        personId: "",
        name: "Anna Junghänel",
        image: "/wuerzburg/anna-junghaenel.webp",
        role: "Unsere stv. Vorsitzende",
      },
      {
        personId: "",
        name: "Jonas Weinhold",
        image: "/wuerzburg/jonas-weinhold.webp",
        role: "Unser Geschäftsführer",
      },
      {
        personId: "",
        name: "Sinan Schuler",
        image: "/wuerzburg/sinan-schuler.webp",
        role: "Unser Schatzmeister",
      },
      {
        personId: "",
        name: "Laura Rumpel",
        image: "/wuerzburg/laura-rumpel.webp",
        role: "Unsere Schriftführerin",
      },
      {
        personId: "",
        name: "Timo Menschner",
        image: "/wuerzburg/timo-menschner.webp",
        role: "Unser Beisitzer",
      },
      {
        personId: "",
        name: "David Mettenborg",
        image: "/wuerzburg/david-mettenborg.webp",
        role: "Unser Beisitzer",
        biography:
          "<p><strong>Gewählter Vertreter im Studentenparlament</strong></p>",
      },
      {
        personId: "",
        name: "Lars Willen",
        image: "/wuerzburg/lars-willen.webp",
        role: "Unser Beisitzer",
      },
    ]),
  ]),
  page("/wir-ueber-uns", "Wer sind wir?", [
    text(
      "<p>Der <strong>Ring Christlich-Demokratischer Studenten</strong> ist der größte und älteste Studentenverband in Deutschland. Er organisiert sich in nahezu allen namhaften deutschen Hochschulstädten. Dazu gehören über 100 Hochschulgruppen an Universitäten, Fachhochschulen und Berufsakademien. Insgesamt haben wir rund 8.000 Mitglieder bundesweit. 2.000 Mitglieder davon entfallen dabei schon auf den Freistaat Bayern.</p>" +
        "<p>Wir verfolgen <strong>konservative, christliche</strong> und <strong>liberale Werte</strong> innerhalb des Verbandes und in unseren Hochschulgruppen vor Ort.</p>" +
        "<p>Unsere politische Arbeit leisten wir in den Gremien der studentischen Selbstverwaltung, wie dem Studentischen Konvent (Studentenparlament/StuPa), dem Sprecherrat (Allgemeiner Studentenausschuss/AStA) oder dem Senat.</p>" +
        "<p>Wir sind <strong>parteiunabhängig</strong>. Trotz eines geteilten <strong>christlich-demokratischen Wertefundaments</strong>, besitzt unsere Würzburger Gruppe, mit ihren in den unterschiedlichsten Fachrichtungen studierenden Mitgliedern, ein weites Spektrum an Meinungen und Ansichten. Das führt zu einem regen Austausch miteinander und bereichert so das Vereinsleben. <br>Wie einst passend in einer RCDS-Publikation zu unserem Selbstverständnis zu lesen war: <strong>„Der RCDS bekennt politisch Farbe, ohne deshalb parteipolitischer Engstirnigkeit zu verfallen.“</strong></p>" +
        "<p>Wir sind ein Verein, eine Gemeinschaft und bieten Mitgliedern ein Netzwerk auf Landes- und Bundesebene.</p>",
    ),
    text(
      "<p>Uns eint die Überzeugung, dass ein Studium mehr ist als nur die bloße Beschäftigung mit dem Studienfach. Gerade die Universitäten bieten viel Freiraum für Engagement, den man zu Zwecken der <strong>persönlichen Weiterentwicklung</strong> nutzen sollte. So können viele Dinge erlernt werden, die im Studium zu kurz kommen. Unsere Mitglieder können in verschiedenen Bereichen der RCDS-Arbeit <strong>Verantwortung übernehmen</strong> und sich so <strong>„soft skills“ aneignen</strong>. Beispielsweise im Bereich Finanzen, bei der Veranstaltungsorganisation, beim Erstellen von Publikationen, Wahlplakaten, der Betreuung unseres Internetauftritts und der Social-Media-Kanäle, im Wahlkampf, und natürlich mit der Einbringung von hochschulpolitischen Ideen.</p>" +
        '<p>Eine besondere Möglichkeit des Engagements stellt die Wahrnahme <a href="/hochschulwahl"><strong>hochschulpolitischer Ämter</strong></a> dar. Wenn du Freude an der Debatte hast, für deine Ansichten rhetorisch eintreten willst und ein dickes Fell hast, dann kannst du für den RCDS Würzburg als Mitglied des <strong>Studentischen Konvents</strong> kandidieren. Dort kannst du mit den Mitgliedern anderer Hochschulgruppen und den Fachschaften auf Tuchfühlung gehen und über Anträge Veränderungen im universitären Alltag durchsetzen. Ebenso kannst du als einer von vier studentischen Vertretern für den <strong>Senat</strong> kandidieren und dort zusammen mit den Vertretern der Professoren und Mitarbeiter wichtige Entscheidungen treffen (z.B. die Berufung von Professoren). Da wir als Studenten einen Großteil unserer Zeit an der Uni verbringen, wollen wir versuchen diese Zeit so angenehm wie möglich zu gestalten.</p>',
      "Wie kannst du dich bei uns engagieren?",
    ),
    text(
      "<p><strong>Du möchtest Dich engagieren?</strong></p>" +
        "<p>Du kannst jederzeit ganz unverbindlich bei einer unserer nächsten Aktivitäten vorbeischauen. Zum Start ins neue Semester sind wir außerdem immer auf der <strong>Ersti-Messe</strong> vertreten.</p>" +
        `<p>Termine und Zugangsdaten zu unseren nächsten Veranstaltungen gibt's auf Social Media, unserer <a href="/">Startseite</a> oder unter "<a href="/aktuelles">Aktuelles</a>"!</p>` +
        "<p><strong>Du möchtest Mitglied werden?</strong></p>" +
        "<p>Dann kannst du gerne den <strong>Mitgliedsantrag</strong> herunterladen, ausfüllen und zur nächsten Veranstaltung mitbringen. Alternativ kannst du uns auch per Mail über <strong>info@rcds-würzburg.de</strong> oder unten angefügtes <strong>Kontaktformular</strong> kontaktieren.</p>" +
        "<p>Wir freuen uns auf Dich!</p>",
      "Sei dabei!",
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
      '<p>Folge uns auf <strong><a href="https://www.instagram.com/rcdswuerzburg/">Instagram</a></strong> und verpasse keine <strong>unserer Events</strong>!</p>',
    ),
    {
      type: "CollectionList",
      props: {
        id: "",
        heading: "Termine",
        collection: "events",
        order: "asc",
        limit: 0,
        empty: "Aktuell sind keine Termine vorhanden.",
      },
    },
  ]),
  page("/hochschulwahl", "Die hochschulpolitischen Gremien der JMU Würzburg", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body: '<h3>"Die Studierenden wirken in der Hochschule durch ihre gewählten Vertreterinnen und Vertreter in den Hochschulorganen nach Maßgabe dieses Gesetzes mit."</h3>',
        attribution: "Art. 27 Abs. 1 Satz 1 BayHIG",
      },
    },
    text(
      "<p>Als studentische Hochschulgruppe wirkt auch der RCDS in den Selbstverwaltungsgremien der Julius-Maximilians-Universität Würzburg mit. Wir setzen uns im Studenten Parlament, dem Senat und Universitätsrat für eure Belange ein - und das ideologiefrei und pragmatisch. Wir stehen für eine Hochschule, an der ein freier akademischer Diskurs im Zentrum steht und die die besten Voraussetzungen für Studium und Lehre bildet.</p>",
    ),
    columns(
      [
        text(
          "<p>Der <strong>Senat</strong> hat eine Vielzahl von Aufgaben. Er bestimmt zum Beispiel <strong>Forschungsschwerpunkte</strong>, beschließt Vorschläge für die <strong>Einrichtung, Änderung und Aufhebung von Studiengängen</strong> oder nimmt zu den Vorschlägen zur <strong>Berufung neuer Professoren</strong> Stellung.</p>" +
            "<p>Der <strong>Universitätsrat</strong> besteht neben den gewählten Senatsmitgliedern noch aus externen Personen aus Wissenschaft und Kultur. Der Universitätsrat <strong>wählt</strong> unter anderem den <strong>Uni-Präsidenten</strong> und die weiteren Mitglieder der <strong>Hochschulleitung</strong> (nicht den Kanzler) und entscheidet über deren Abwahl, beschließt über die <strong>Einrichtung, Änderung und Aufhebung von Studiengängen</strong> und stellt den <strong>Körperschaftshaushalt</strong> fest.</p>" +
            "<p><strong>Für den RCDS sitzen in der Legislaturperiode 2024/2025 im Senat und Universitätsrat:</strong></p>" +
            "<p><strong>-</strong></p>",
          "Senat und Universitätsrat",
        ),
      ],
      [
        text(
          "<p>Das <strong>Studentenparlament</strong> ist die offizielle studentische Vertretung der Studenten an der JMU Würzburg. Er wird jedes Jahr in den Hochschulwahlen von den Studenten gewählt. Aufgabe ist es, der <strong>Studentenschaft eine Stimme zu geben</strong> und sie zu vertreten, sowie im Sinne der Studentenschaft <strong>Diskussionen zu führen</strong> und <strong>Beschlüsse zu fassen</strong>. Außerdem <strong>wählt</strong> das Parlament den <strong>Studentischen Sprecherrat</strong>, das ausführende Organ der studentischen Vertretung.</p>" +
            "<p><strong>Für den RCDS sitzen in der Legislaturperiode 2025/2026 im Studentenparlament:</strong></p>" +
            "<p><strong>Jonathan Maier und David Mettenborg</strong></p>",
          "Studentenparlament",
        ),
      ],
    ),
  ]),
];
