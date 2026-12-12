import { page, text, cards, downloads, list, profiles, board } from "./content";

export const bayreuth = [
  page("/wir-ueber-uns/vorstand", "Vorstand", [
    board([
      {
        personId: "",
        name: "Daria Rauschelbach",
        image: "/bayreuth/daria-rauschelbach.webp",
        role: "Vorsitzende",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Verbandsangelegenheiten, Repräsentation nach außen; Social-Media</p>",
        email: "info@rcds-bayreuth.de",
      },
      {
        personId: "",
        name: "Frederick Strösser",
        image: "/bayreuth/frederick-stroesser.webp",
        role: "Erster stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Repräsentation nach außen</p>",
      },
      {
        personId: "",
        name: "Marisella Geißler",
        image: "/bayreuth/marisella-geissler.webp",
        role: "Zweite stellvertretende Vorsitzende",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Veranstaltungsorganisation; Social-Media; Website</p>",
      },
      {
        personId: "",
        name: "Felix Schreiber",
        image: "/bayreuth/felix-schreiber.webp",
        role: "Schatzmeister",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Verwaltung der Finanzen</p>",
      },
      {
        personId: "",
        name: "Susanna Naumer",
        image: "/bayreuth/susanna-naumer.webp",
        role: "Leiterin des politischen Beirats",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Entwicklung der politischen Inhalte</p>",
      },
      {
        personId: "",
        name: "Luca Schleicher",
        image: "/bayreuth/luca-schleicher.webp",
        role: "Schriftführer",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Schriftführung</p>",
      },
      {
        personId: "",
        name: "Frederick Tjaden",
        image: "/bayreuth/frederick-tjaden.webp",
        role: "Beisitzer",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Veranstaltungsorganisation</p>",
      },
      {
        personId: "",
        name: "Ulrike Niederkleine",
        image: "/bayreuth/ulrike-niederkleine.webp",
        role: "Beisitzerin",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>Aufgabenbereich:</strong> Social-Media</p>",
      },
      {
        personId: "",
        name: "Adrian Bär",
        image: "/bayreuth/adrian-baer.webp",
        role: "Mitglied des RCDS Landesvorstandes",
        biography:
          "<p><strong>Studiengang:</strong> Lehramt Gymnasium Mathematik/Physik</p>",
      },
      {
        personId: "",
        name: "Julia Höhmann",
        image: "/bayreuth/julia-hoehmann.webp",
        role: "Kreisvorsitzende JU Bayreuth-Stadt",
        biography: "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>",
      },
    ]),
  ]),
  page("/das-sind-wir", "Das sind wir!", [
    text(
      '<blockquote><p>Wir sind der "Ring Christlich-Demokratischer Studenten an der Universität Bayreuth e.V.", meist als <a href="/wir-ueber-uns/ueber-den-rcds">RCDS Bayreuth e.V.</a>, abgekürzt und eine politische Hochschulgruppe an der Universität Bayreuth.</p>' +
        "<p>Wir arbeiten aktiv in den Hochschulgremien mit, veranstalten Events zur Kontaktpflege zwischen Studenten, bieten studienbezogene Serviceleistungen für Studenten an, geben Publikationen zur Staatsbürgerlichen Bildung heraus und veranstalten Seminare, Vorträge und Diskussionen.</p></blockquote>",
    ),
    cards([
      [
        "Vorstand",
        "/wir-ueber-uns/vorstand",
        "",
        "/bayreuth/das-sind-wir-1.webp",
      ],
      [
        "Politischer Beirat",
        "/politischer-beirat",
        "",
        "/bayreuth/das-sind-wir-2.webp",
      ],
      [
        "Mandatsträger",
        "/wir-ueber-uns/mandatstraeger-404",
        "",
        "/bayreuth/das-sind-wir-3.webp",
      ],
      [
        "IN LAND, BUND UND EUROPA",
        "/das-sind-wir/land-und-bund",
        "",
        "/bayreuth/das-sind-wir-4.webp",
      ],
    ]),
  ]),
  page("/wir-ueber-uns/ueber-den-rcds", "DAS SIND WIR!", [
    text(
      '<p>Wir sind der "Ring Christlich-Demokratischer Studenten an der Universität Bayreuth e.V.", meist als RCDS Bayreuth e.V., abgekürzt und eine politische Hochschulgruppe an der Universität Bayreuth.</p>' +
        "<p>Wir arbeiten aktiv in den Hochschulgremien mit, veranstalten Events zur Kontaktpflege zwischen Studenten, bieten studienbezogene Serviceleistungen für Studenten an, geben Publikationen zur Staatsbürgerlichen Bildung heraus und veranstalten Seminare, Vorträge und Diskussionen.</p>" +
        "<p>Die Organe unseres Vereins sind:</p>" +
        "<ul>" +
        "<li><p><strong>Die Mitgliederversammlung</strong></p><p>Die Mitgliederversammlung ist das höchste Organ. Sie bestimmt die Richtlinien der Arbeit unseres RCDS und wählt den Vorstand, die Landesdelegierten sowie die Kassenprüfer. Wahlberechtigt sind alle aktiven Mitglieder. Die Mitgliederversammlung wird mindestens einmal im Semester einberufen.</p></li>" +
        "<li><p><strong>Der Vorstand</strong></p><p>Der Vorstand besteht aus bis zu acht gewählten Mitgliedern:</p>" +
        "<ul>" +
        "<li>der Vorsitzende</li>" +
        "<li>bis zu zwei Stellvertretern des Vorsitzenden</li>" +
        "<li>dem Vorsitzenden des Politischen Beirates</li>" +
        "<li>dem Schatzmeister</li>" +
        "<li>sowie bis zu drei weiteren Vorstandsmitgliedern (Beisitzern), die gewöhnlicherweise die Funktionen des Geschäftsführers, des Pressesprechers und des Neumitgliederbeauftragten besetzen.</li>" +
        "</ul>" +
        "<p>Außerdem können durch Vorstandsbeschluss Personen kooptiert werden. Kooptierte sind nicht stimmberechtigt und nehmen damit ausschließlich beratend an den Vorstandssitzungen teil.</p>" +
        "<p>Im Regelfall wird der Vorstand jährlich durch die Mitgliederversammlung gewählt.</p>" +
        "<p>Der Vorstand erledigt die laufenden Angelegenheiten des Vereins, führt mit dem Politischen Beirat die Beschlüsse der Mitgliederversammlung aus und verwaltet das Vereinsvermögen.</p>" +
        "</li>" +
        '<li><p><strong>Der Politische Beirat, sog. "PB".</strong></p><p>Für die Dauer eines Jahres werden durch den Vorstand drei bis fünf politische Beiräte gewählt, die den Vorstand unterstützen und Anträge der übergeordneten Gremien, der RCDS-Fraktion sowie grundsätzliche Stellungnahmen erarbeitet.</p></li>' +
        "</ul>",
    ),
    text(
      "<p>Wir hoffen, dass wir Dir hier anhand der wichtigsten Regelungen unserer Satzung einen Überblick über die Mitgliedschaft bei uns ermöglichen können. Selbstverständlich stehen unser Mitgliederbeauftragter, der Vorsitzende und der weitere Vorstand jederzeit gerne bei Fragen Rede und Antwort.</p>" +
        "<p>Grundsätzlich unterscheiden wir zwischen den aktiven Mitgliedern und den Fördermitgliedern.</p>" +
        "<p>Aktive Mitglieder können bei uns alle an der Universität Bayreuth immatrikulierten Studenten und Referendare bis zur zweiten Staatsprüfung werden, die bereit sind, die Vereinsziele zu fördern und nicht einer anderen politischen Hochschulgruppe angehören, deren Ziele mit den Grundsätzen unseres RCDS unvereinbar sind.</p>" +
        "<p>Fördermitglieder können alle aktiven Mitglieder sowie unsere Freunde und Förderer werden.</p>" +
        "<p>Wir freuen uns immer über jedes neue Mitglied in unseren Reihen!</p>" +
        "<p>Ein Mitgliedsantrag muss satzungsgemäß in Textform an den Vorstand gerichtet werden, der über die Aufnahme entscheidet. In den häufigsten Fällen stehen wir ja schon vorher mit Dir in Kontakt und Du hast Dir unsere Gruppe und unsere Veranstaltungen bereits angeschaut, sodass wir Dir einfach ein Mitgliedsantragsformular geben könne, was das erleichtert.</p>" +
        "<p>Der Mitgliedsbeitrag beträgt mindestens 15€/ Jahr, damit wir eine solide politische Arbeit bestreiten können.</p>",
      "DIE MITGLIEDSCHAFT BEI UNS",
    ),
  ]),
  page("/wir-ueber-uns/mandatstraeger-404", "MANDATSTRÄGER", [
    text(
      "<p>Um euren Studienalltag zu verbessern, arbeiten wir in den Hochschulgremien mit. Bei der Hochschulwahl 2026 konnten wir unsere drei Sitze im Studierendenparlament (StuPa) verteidigen und unser Ergebnis gegenüber dem Vorjahr um einen weiteren Platz verbessern. Im StuPa gibt es auch die Möglichkeit, sich für Beauftragtenposten zu bewerben und in bestimmten Fachressorts mitzuarbeiten.</p>",
    ),
    profiles([
      {
        personId: "",
        name: "Luca Schleicher",
        role: "Hochschulrat",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>weitere Posten:</strong></p>" +
          "<ul>" +
          "<li>Mitglied des Auswahlgremium Deutschlandstipendium</li>" +
          "<li>Teil der Präsidialkommission Studienzuschüsse</li>" +
          "</ul>",
      },
      {
        personId: "",
        name: "Daria Rauschelbach",
        role: "Senat",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>weitere Posten:</strong></p>" +
          "<ul>" +
          "<li>Teil der Präsidialkommission Bibliotheksangelegenheiten</li>" +
          "<li>Mitglied der Vertretersammlung des SWO</li>" +
          "<li>Mitglied im Verhandlungsteam zum Semesterticket</li>" +
          "</ul>",
      },
      {
        personId: "",
        name: "Frederick Strösser",
        role: "Sprecher StuBSI",
        biography:
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>" +
          "<p><strong>weitere Posten:</strong></p>" +
          "<ul>" +
          "<li>Teil der Präsidialkommission Chancengleichheit und Diversity</li>" +
          "</ul>",
      },
      {
        personId: "",
        name: "Ulrike Niederkleine",
        role: "Teil der Präsidialkommission für Internationales",
        biography: "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>",
      },
    ]),
  ]),
  page("/politischer-beirat", "Politischer Beirat", [
    text(
      "<p>Der Politische Beirat des RCDS Bayreuth e.V. (PB) besteht aus drei bis zehn Mitgliedern, die vom Gruppenvorstand für die Amtszeit von einem Jahr berufen werden.</p>" +
        "<p>Der PB berät den Gruppenvorstand in programmatischen Fragen und ist Zentrum der inhaltlichen Arbeit des RCDS Bayreuth e.V. und bereitet den Großteil der Anträge für die Sitzungen des Studierendenparlaments und für Versammlungen des RCDS Landesverbandes vor.</p>",
    ),
    profiles(
      [{ personId: "", name: "Susanna Naumer", role: "Leiterin des PB" }],
      "Mitglieder",
    ),
  ]),
  page("/das-sind-wir/land-und-bund", "RCDS BAYREUTH IN LAND UND BUND", [
    text(
      "<p>Der RCDS ist eine große Familie von Hochschulgruppen an Universitäten in ganz Deutschland. Um unsere Ziele und Positionen auch in der übergeordneten Politik Gehör zu verschaffen, arbeiten unsere Verbände mit regionalen und überregionalen Politikern zusammen, um die Interessen der Studenten auch auf höherer Ebene zu vertreten und die studentische Zukunft mitzugestalten.</p>" +
        '<p>Wir, der RCDS Bayreuth, sind stolz, im Landesvorstand und dem politischen Beirat des <a href="https://rcds-bayern.de/">RCDS Bayern</a> vertreten zu sein. Auch im Vorstand und den Gremien des <a href="https://www.rcds.de/">RCDS-Bundesverbands</a> ist der RCDS Bayreuth zahlreich vertreten. So sind wir Teil des politischen Beirats, dem Bundesfachausschuss Internationales und der Task Force für Gruppen, SocialMedia und Kampagnen.</p>',
    ),
    profiles([
      {
        personId: "",
        name: "Adrian Bär",
        role: "Landesschatzmeister",
        biography:
          "<p><strong>Studiengang:</strong> Lehramt Gymnasium Mathematik/Physik</p>",
      },
      {
        personId: "",
        name: "Susanna Naumer",
        role: "Mitglied im Politischen Beirat des RCDS Landesverbandes",
        biography:
          "<p><strong>Aufgabe:</strong> Task Force Inhalte</p>" +
          "<p><strong>Studiengang:</strong> Rechtswissenschaften</p>",
      },
    ]),
  ]),
  page("/hochschulwahl", "Die Wahl zum Studierendenparlament", [
    text(
      "<p><strong>Was ist das StuPa?</strong></p>" +
        "<p>Das Studierendenparlament an der Uni Bayreuth, kurz „StuPa“, besteht aus 29 Mitgliedern und wird jährlich neu von den Studenten gewählt. Dabei gehen 14 Sitze an die 7 Fachschaften, die 15 weiteren an die politischen Hochschulgruppen.</p>" +
        "<p>Der RCDS konnte im letzten Jahr erneut seine drei Sitze im StuPa verteidigen - damit ist unser Ziel für die Hochschulwahl 2026 klar, wir wollen den Kurs halten und weiter Fahrt aufnehmen!</p>" +
        "<p><strong>Wer vertritt den RCDS im StuPa?</strong></p>" +
        '<p>Unsere <a href="/wir-ueber-uns/mandatstraeger-404">derzeitigen Vertreter</a> sind Luca Schleicher, Daria Rauschelbach und Susanna Naumer.</p>' +
        "<p><strong>Was haben wir bisher erreichen können?</strong></p>" +
        '<p>Als eure Interessenvertreter wollen wir durch gezielte Anträge das Studieren und Leben am und auf dem Campus erleichtern und verbessern. Dieses Jahr wurde erneut unser Antrag zur Einführung eines "Wahl-O-Meters" (angelehnt an den Wahl-O-Maten der Bundeszentrale für politische Bildung) angenommen.</p>' +
        "<ul>" +
        "<li>Parkplatzmarkierungen: Um die Parkkapazitäten zu erhöhen und die allgemeine Parksituation dadurch zu verbessern, hat der RCDS für das Ziehen von Parkplatzmarkierungen eingesetzt. Durch das Engagement der beiden Abgeordneten wurde dieses Vorhaben in die Wirklichkeit umgesetzt.</li>" +
        "<li>Glasflaschen in den Bibliotheken: Auf unsere Initiative hin beschloss das StuPa sich für Glasflaschen in den Bibliotheken einzusetzen.</li>" +
        "<li>Einführung des Wahl-O-Meters zur Hochschulwahl</li>" +
        "<li>Für Sprachkurse in Kulmbach: Gemeinsam mit der Fachschaft in Kulmbach haben wir im StuPa erfolgreich einen Antrag auf Einführung von Sprachkursen in Kulmbach gestellt. Nun setzt sich das StuPa dafür bei der Verwaltung ein.</li>" +
        "</ul>",
    ),
    text("", "Unsere Kandidaten 2026"),
    {
      type: "Images",
      props: {
        id: "",
        layout: "posters",
        enlarge: true,
        images: [
          {
            src: "/bayreuth/hochschulwahl-1.webp",
            alt: "Luca Schleicher – Weniger Steine, mehr Parkplätze. Liste 4, Platz 1",
            caption: "",
          },
          {
            src: "/bayreuth/hochschulwahl-2.webp",
            alt: "Ulrike Niederkleine – Einfach machen. Liste 4, Platz 2",
            caption: "",
          },
          {
            src: "/bayreuth/hochschulwahl-3.webp",
            alt: "Frederick Strösser – Bildung statt Bevormundung. Liste 4, Platz 3",
            caption: "",
          },
          {
            src: "/bayreuth/hochschulwahl-4.webp",
            alt: "RCDS – Die beste Wahl! Liste 4",
            caption: "",
          },
        ],
      },
    },
    text(
      "<p>Auf unseren ersten drei Listenplätzen kandidieren Luca Schleicher, Ulrike Niederkleine und Frederick Strösser.</p>" +
        "<p>Es kandidieren außerdem:</p>" +
        '<ol start="4">' +
        "<li>Daria Rauschelbach</li>" +
        "<li>Marisella Geißler</li>" +
        "<li>Susanna Naumer</li>" +
        "<li>Noel Boldin</li>" +
        "<li>Wolfgang Ficht</li>" +
        "<li>Peter Braun</li>" +
        "<li>Marcel Biering-Winter</li>" +
        "<li>Jannick Tomann</li>" +
        "<li>Sebastian Bauer</li>" +
        "<li>Max Hilse</li>" +
        "<li>Clemens Hutengs</li>" +
        "<li>Marinella Moosmüller</li>" +
        "<li>Julian Burg</li>" +
        "<li>Benedikt Löffler</li>" +
        "<li>Leon-Justin Zwerrenz</li>" +
        "<li>Adrian Bär</li>" +
        "<li>Frederick Tjaden</li>" +
        "</ol>",
    ),
    text(
      "<p>Unsere wichtigsten Punkte:</p>" +
        "<ul>" +
        "<li><strong>Tradition Leben - Zukunft gestalten:</strong> Für mehr Themen-&amp; Kulturwochen in unserer Mensa</li>" +
        "<li><strong>Für ein lebendiges Campusleben:</strong> Mehr Arbeits- und Aufenthaltsplätze auf unserem Campus</li>" +
        "<li><strong>Für ein Studium, das läuft:</strong> mehr Unterstützung bei studentischer Forschung und für Bürokratieabbau an unserer Uni</li>" +
        "<li><strong>Mit einem Netzwerk, das uns weiterbringt:</strong> Förderung des studentischen Austausches mit Vertretern aus Politik und Gesellschaft, lokal und international</li>" +
        "</ul>",
      "Unser Programm",
    ),
    downloads(
      [
        [
          "Wahlprogramm 2026",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/hochschulwahl%202026/Wahlprogramm%202026.pdf",
        ],
        [
          "Election program 2026",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/hochschulwahl%202026/Election%20program%202026.pdf",
        ],
      ],
      "Unser vollständiges Programm ist hier verfügbar!",
    ),
  ]),
  page("/veroeffentlichungen", "Aktuelles, Termine und mehr!", [
    text(
      "<p>Hier findet ihr alle Infos zu anstehenden Terminen und Events, Input zu unserer aktuellen Arbeit und mehr!</p>",
    ),
    cards([
      ["Pressemitteilungen", "/presse"],
      ["#tiefergehen", "/veroeffentlichungen/tiefergehen"],
    ]),
  ]),
  page("/presse", "Pressemitteilungen", [list("press", "", 0, "cards")]),
  page(
    "/presse/kein-antisemitismus-am-campus",
    "KEIN ANTISEMITISMUS AM CAMPUS!",
    [
      text("<p>Hier könnt Ihr diesen nachlesen!</p>"),
      downloads([
        [
          "PM Antisemitismus",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/PM%20Antisemitismus.pdf",
        ],
      ]),
    ],
    {
      collection: "press",
      backLink: "/presse",
      summary:
        'Die gestrige Diskussionsveranstaltung "Palestine: A Universal Call To Freedom" hat uns schockiert und entsetzt. Ein Redner, der im Vorfeld den Terror der Hamas verherrlicht hat und die Verneinung des Existenzrechts Israels haben uns bewogen, einen offenen Brief an die Hochschulleitung und Pressemitteilung zu versenden.',
    },
  ),
  page("/veroeffentlichungen/tiefergehen", "#tiefergehen", [list("reports")]),
  page(
    "/veroeffentlichungen/tiefergehen/1-advent-2023",
    "1. Advent 2023",
    [
      text(
        "<p><strong>“Advent” heißt Jesus kommt zu uns. Aber wer ist Jesus?</strong></p>" +
          "<p>Adventliche Gedanken zu den sieben Ich-bin-Worten des Johannesevangeliums von Pfarrer Otto Guggemos, Bayreuth – St. Georgen.</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin das Brot des Lebens.</strong></p>" +
          "<p>Brot ist lecker. Brot ist Leben.</p>" +
          "<p>Von Jesus wurde erzählt, dass er mit nur fünf Broten und zwei Fischen fünftausend Menschen satt gemacht hat. Die Leute waren begeistert und wollten ihn zu ihrem Brot-König machen. Weil sie bei ihm die Fülle erlebt haben.</p>" +
          "<p>Dabei wird gar nicht gesagt, ob Jesus das Brot auf wundersame Weise vermehrt hat, oder ob er sie auf wundersame Weise dazu gebracht hat, endlich miteinander zu teilen, was sie schon längst hatten. Vielleicht, weil es keinen Unterschied macht? Vielleicht, weil alles Brot von ihm ist? Er ist der Schöpfer, er ist der Geber, er ist der Macher. Er ist das Brot des Lebens.</p>" +
          "<p>Zum König hätten sie ihn gemacht, aber dass er selbst das Brot des Lebens ist, Lebensgrundlage, das geht vielen dann doch zu weit. Und viele wenden sich ab. Da fragt Jesus seine zwölf Jünger: Wollt ihr auch fortgehen? Aber Petrus antwortet: Wohin sonst sollten wir gehen?</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin das Licht der Welt.</strong></p>" +
          "<p>Kennen Sie die Geschichte, wo sie eine Frau steinigen wollen? Und Jesus sagt nur: Wer unter euch ohne Sünde ist, der werfe den ersten Stein. Sie sind alle weg gegangen, keiner hat die Frau mehr angeklagt.</p>" +
          "<p>Aber Jesus setzt noch einen drauf und sagt: Ich bin das Licht der Welt. Wer mir nachfolgt, der wird nicht wandeln in der Finsternis.</p>" +
          "<p>So ist das also: Jesus, die Liebe in Person, leuchtet auch in die dunklen Ecken meines Lebens hinein, macht hell, was ich lieber verstecken würde und zur Ablenkung auf anderen herumhacke.</p>" +
          "<p>Wer mir nachfolgt, wird nicht wandeln in der Finsternis, sondern das Licht des Lebens haben. Wir sollen das Licht tragen. Das ist unsere Berufung. Wenn Jesus zu uns kommt und unser Herz hell macht, dann wird es hell auch für die Menschen die um uns im Dunkeln sind.</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin die Tür.</strong></p>" +
          "<p>Türen öffnen Räume. Eine Türe kann eine neue Welt öffnen. Kennen Sie die Geschichten von Narnia? Wo sich hinter der Türe des geheimnisvollen Kleiderschranks das sagenhafte Land Narnia verbirgt.</p>" +
          "<p>Jesus ist die Tür. Er öffnet Wege, zu Gott, zu einander, zu mir selbst.</p>" +
          "<p>Jesus ist die Tür. Was dahinter ist, weiß nur, wer hindurchgeht.</p>" +
          "<p>Wer wagt den Schritt des Glaubens? Den Weg nach Hause. Heim, wo meine Sehnsucht wohnt, wo Gott wohnt.</p>" +
          "<p>Manchmal ist es uns zu zugig, wenn Türen offen stehen. Manchmal mögen wir es auch nicht, wenn der Wind des Gottesgeistes uns um die Ohren bläst, und wir machen lieber die Türe zu.</p>" +
          "<p>Aber Jesus liebt es, Wege zu öffnen. Den Weg zum Mitmenschen, den Weg zu Gott, den Weg zu mir selbst.</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin der gute Hirte.</strong></p>" +
          "<p>Ich bin ein Schaf. Schade eigentlich, manchmal wäre ich lieber ein Adler. Aber in der Bibel steht es immer wieder: Ich bin ein Schaf. Mein Horizont ist nicht so weit, wie ich das gerne hätte.</p>" +
          "<p>Jesus ist der gute Hirte. Verlässlich, stark. Er schützt mich.</p>" +
          "<p>Ein kluges Schaf kennt nicht den Weg, es kennt den Hirten. Ich muss nicht dauernd grübeln und zweifeln. Ich darf seine Stimme hören und ihm folgen. Das tut gut: Keine Angst, sondern Vertrauen. Und mutig losgehen in diesen dunklen Tagen.</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin die Auferstehung und das Leben.</strong></p>" +
          "<p>Wie wird das sein? Gibt’s im Himmel nur Manna? Werden wir dort Fußball spielen? Oder nur Harfe?</p>" +
          "<p>Was ist ewiges Leben, wie ist der Himmel? Sind wir dann nur Geister? Oder Sterne? Oder sitzen wir auf den Wolken und lassen die Beine baumeln?</p>" +
          "<p>Alle Bilder, alle Vorstellungen sind entweder leer und theoretisch, oder sie sind drollig.</p>" +
          "<p>Ich brauche keine billigen Vertröstungen. Ich brauche keine leeren Theorien. Ich brauche eine lebendige Beziehung, die mir Hoffnung gibt. Ich brauche jemanden, der mich auch im Leiden, im Sterben nicht allein lässt. Aus dessen Hand mich niemand reißen kann, auch nicht wenn ich den Weg gehen muss, den wir alle nur alleine gehen.</p>" +
          "<p>Ich brauche keine Theorien über das Leben nach dem Tod. Ich brauche Jesus. Er ist die Auferstehung und das Leben.</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin der Weg, die Wahrheit und das Leben.</strong></p>" +
          "<p>Kurz vor seinem Tod, beim letzten Abendmahl, sagt Jesus zu seinen Freunden: Wo ich hingehe, den Weg wisst ihr. Da fragt ihn Thomas: Wir wissen nicht, wo du hingehst; wie können wir den Weg wissen? Und Jesus antwortet: Du kennst doch mich! Ich bin der Weg. Geh nur mit mir, dann erreichst du das Ziel.</p>" +
          "<p>Jesus ist der Weg. Er ist nicht der der Liegestuhl. Christsein heißt nämlich unterwegs sein.</p>" +
          "<p>Jesus ist der Weg und die <em>Wahrheit</em>. Er ist vertrauenswürdig. Das bedeutet viel, denn Glauben gibt Fundament und Selbstbewusstsein.</p>" +
          "<p>Jesus ist der Weg, die Wahrheit <em>und das Leben</em>. Er zeigt, was im Leben wirklich zählt. Er gibt uns Freiheit und Hoffnung. Er ist unseren Tod gestorben, damit wir mit ihm das Leben haben.</p>" +
          "<p>Jesus ist der Weg zu Gott. Wir sind nicht perfekt. Christsein heißt auf dem Weg sein. Aber der Weg hat einen Namen: Jesus Christus.</p>" +
          "<p><strong>Jesus hat gesagt: Ich bin der wahre Weinstock.</strong></p>" +
          "<p>Wein wächst an der Rebe. Wenn’s der Rebe gut geht, wachsen gute Weintrauben. Aber was braucht die Rebe, damit es ihr gut geht? Sie wächst auf dem Weinstock. Der Weinstock hat tiefe Wurzeln und versorgt die Rebe mit Saft und Lebenskraft.</p>" +
          "<p>So geht christliches Leben: festhalten an der Wurzel und sich strecken. An Jesus dranbleiben, dann wachsen die Früchte von alleine: Liebe, Freude, Friede, Geduld, Freundlichkeit, Güte, Treue.</p>" +
          "<p>Ohne Jesus geht es nicht. Beten, mit Jesus reden. Bibel lesen, auf Gott hören, Gottesdienst feiern, Zeit mit ihm verbringen. Wo ist die nächste Kirche? Wann ist der nächste Gottesdienst? Bleiben Sie dran!</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-12-03",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/tiefergehen/buss-und-bettag-484",
    "Buß- und Bettag",
    [
      text(
        "<p>„Es tut mir leid.“ Diese vier Wörter lassen sich oft nicht leicht sagen. Wir sind zu stolz oder auch manchmal selbst zu verletzt, um das zu sagen. Vielleicht gab es einen Streit oder auch einfach nur ein Missgeschick und so vieles würde sich lösen, wenn wir es einfach nur über’s Herz brächten, dem Anderen unser Versagen einzugestehen. Aber etwas in uns hindert uns daran, unser Fehlverhalten uns selbst und den Menschen gegenüber zuzugeben. Martin Luther beschreibt diese Haltung mit einem wunderbar bildhaften Wort, er spricht vom ‚in sich verkrümmten Menschen‘. Es ist der Mensch, der so sehr auf sich selbst und sein eigenes Leid schaut, dass ihm der Blick auf den Menschen neben ihm verbaut ist – und zwar durch ihn selbst! Der Buß- und Bettag erinnert uns daran, dass wir genau so sind, dass wir immer wieder Fehler machen, unter denen die Menschen in unserer Umgebung zu leiden haben. Der Buß- und Bettag bleibt aber nicht bei dieser negativen Sicht. Er sagt: Lass dich aufrichten, höre das Wort, das dich frei macht und durch das du lernst, loszulassen. Im Mitgefühl Gottes mit der Welt sehen wir heute, wie wir selbst loslassen können und „vergnügt, erlöst, befreit“ (Hanns Dieter Hüsch) wieder mit uns selbst, mit den Menschen um uns und mit Gott in Kontakt kommen.</p>" +
          "<p>Worte von <strong>Pfarrer Dr. Carsten Brall</strong></p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-11-22",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/tiefergehen/erntedank",
    "Erntedank",
    [
      text(
        "<p>Die Haltung des Dankens hat es bei uns nicht leicht. Wir leben in Zeiten, in denen vor allem Rechte und Verantwortlichkeiten eine große Rolle spielen. Eine noch so kleine Geste wie das Vorlassen des Kunden, der nur eine Flasche Wasser im Supermarkt kaufen möchte, während man selber im Begriff ist, einen vollen Einkaufswagen am Band auszubreiten, wird immer seltener. Dabei ist unser Leben von seinem Beginn an verdankt. Danken müssen wir oft erst lernen, dann aber meist bitter. Im Abklingen einer Krankheit wird der selbständig zurückgelegte Weg ins Bad zu einer Leistung, über die man sich dankbar freut. Der griechische Philosoph Epikur war ein Meister der glücklichen, weil genussvollen, Lebensführung, eine, die es zu erlernen gelte. Er meinte, dass die bewusst mit Dank erlebte Abwesenheit von Schmerz schon reiche, um glücklich zu sein: <em>„Gebt mir einen Becher Wasser und ein Stück Käse, und ich will mit Zeus um Glückseligkeit wetteifern“</em>.</p>" +
          "<p>Ein berührendes Beispiel ist Michael J. Fox. Dieser Schauspieler begann eine vielversprechende Karriere in Hollywood in den 80er und 90er Jahren. Dann erkrankte er an Parkinson. Im Jahr 2000 beendete er seine Schauspielerkarriere. In seiner Autobiographie „Lucky Man“ schreibt er: <em>„Wenn ich einen Deal mit Gott machen könnte, dass er die Parkinson-Krankheit von mir nimmt und die letzten 10 Jahre auslöscht – ich würde das nicht machen. Mein Leben ist jetzt so gut. Ich helfe vielen Menschen, die mit den Folgen der Krankheit zu kämpfen haben. Und das lässt mich mein Leben als ein wertvolles Geschenk annehmen“</em>.</p>" +
          "<p>Danken ist ein wichtiges Moment unserer Zivilisation. Es befreit aus der bloßen Isolation von individuellen Rechten und Verantwortlichkeiten und weitet den inneren Horizont. Urgrund des Seins ist uns Christen Gott. Von der großen Denkerin und Heiligen Edith Stein stammt folgendes Gebet:</p>" +
          "<p><em>Ohne Vorbehalt und ohne Sorgen<br>leg ich diesen Tag in deine Hand.<br>Sei mein Heute, sei mein gläubig Morgen,<br>sei mein Gestern, das ich überwand.<br>Frag mich nicht nach meinen Sehnsuchtswegen,<br>bin aus deinem Mosaik ein Stein.<br>Wirst mich an die rechte Stelle legen,<br>deinen Händen bette ich mich ein.</em></p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-10-01",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/ostern",
    "Ostern",
    [
      text(
        "<p>Der Glaube an Jesu Auferstehung genießt bei der Mehrheit derer, die sich Christen nennen, keine Relevanz. Ist das eine normale Weiterentwicklung unseres Glaubens hin zu einer zeitgemäßen, rein christlichen Moral oder ein Abfall vom Glauben?</p>" +
          "<p>Schauen wir in die Bibel: Ist Christus nicht auferstanden, ist unser Glaube leer und sinnlos, so Paulus im 1. Korinther-Brief 15. Gut, aber wie Auferstehung? In den vergangenen Jahrzehnten haben wir oft genug einen Bogen darum gemacht, die Frage, ob das Grab leer war, erschien in Schulzimmern und Hörsälen viel zu unanständig und wurde mehr und mehr vergeistigt, dahingehend, dass das ja nicht so wichtig sei, denn es ginge doch vielmehr um die Sache Jesu, seine allein befreiende Botschaft, hinein in ein erlöstes und gutes Leben. Die Jünger, so hört man da, hätten nach einem ersten Schock, einfach trotzig die Botschaft Jesu nach seinem Tod weitergetragen.</p>" +
          "<p>Darin kommt letztlich ein Bemühen zum Vorschein, den Glauben zu retten, ihn irgendwie zeitgemäß zu machen. Der erste, der das so dachte, war der 1976 verstorbene Theologe Rudolf Bultmann. Er sagte, der christliche Glauben an die Auferstehung sei unvereinbar mit dem modernen Weltbild. Und er fügte seinerzeit noch hinzu, dass das ja nichts ändere an der christlichen Moral. Man suchte den Ausgleich mit dem, der nicht glauben kann und stößt nicht mehr an. Das Gefährliche daran ist, dass in diesem Wörtchen zeitgemäß sich verräterisch verbirgt, dass das eine rein subjektive und auch lokale Deutung sein kann. Denn hineingesprochen wurde dieser Satz, dass die Auferstehung Jesu völlig gleichgültig, dass seine befreiende Botschaft das Entscheidende sei, in eine Welt, die mit sich gut war. Hinein in einen Alltag, in dem wir – etwas überspitzt gesagt, sehr zufrieden mit uns sind. Eines Alltags, den wir hier auf diesem Fleckchen der Erde, auf dem wir so gut und so gern auf Kosten anderer in der Welt schön leben. Wir sind modern, aufgeklärt und gute Menschen, da sind wir uns einig. Wir genügen uns selbst und genießen ein – im Vergleich mit dem Rest der Welt – sehr lebenswertes Leben mit unerhörten Privilegien. Ausbrüche von Gewalt bei uns reden wir gerne weg, wenn fundamentalistische Mörder ein Blutbad anrichten, dann sind sie psychisch auffällig. Wenn ein mörderischer Krieg in unserer Nähe tobt, naja, das sind ja die Russen, aber wir?! Wir sind moralisch gut, leben gut und ordentlich, spenden großzügig, setzen auf Nachhaltigkeit, auf Selbstbestimmung pur, leben doch alles, was christlich ist, oder? Lass das Grab Grab sein. Wenn wir uns aber selber genug sind, warum fällt uns dann die Decke auf den Kopf? Fehlt uns bei allem „gut und selbstbestimmt-Sein“ vielleicht doch etwas, was ich mir nicht selber machen kann.</p>" +
          "<p>Zwei Punkte dazu. Kürzlich bin ich über einen Bericht gestolpert, der mich hat aufhorchen lassen. Die aktuelle Mode des NoFap. Junge Leute erzählen im Internet, dass sie der riesige Konsum von Pornos - 40% alles Internetkonsums bei uns ist pornographisch – dass das unfähig machte, mit richtigen lebendigen Menschen Liebe zu erleben, geschweige denn, Liebe im Bett mit realen Menschen machen zu können. Ziel ist, mindestens 90 Tage völlig enthaltsam zu sein, ohne Pornos, ohne Selbstbefriedigung. So verschroben mir diese Leute, die da stolz von ihrer Enthaltsamkeit erzählen schon wieder vorkommen, so setzen sie doch ein Fragezeichen hinter so manche Ersatzhandlungen in unserem Leben, und erst recht hinter die Parallelwelt des Internets. Genügen wir uns doch nicht selber, können wir uns doch nicht alles selber machen?!</p>" +
          "<p>Das andere aktuelle Beispiel. Eine deutsche Historikerin, Heike Görtemaker, hat ein Buch herausgegeben, Hitlers Hofstaat. Darin beschreibt sie mit erschreckender Genauigkeit, wie menschlich und zuvorkommend nett der Obernazi in seinem persönlichen Umfeld war, er war kein einsamer Mörder wie Stalin, der seine Freunde alle paar Jahre ermorden ließ und austauschte, er sprach mit seinem inneren Kreis beim täglichen Kuchenessen galant. Wir sind gewöhnt, seit Joachim Fest Hitler als stets brüllendes Monster zu sehen und ihn als Dämon von uns wegzuschieben, das sind nicht wir, das waren wir nie, das gibt es nicht mehr, das sind psychisch auffällige Einzelfälle, und reiben uns die Augen davor, wenn ein Krieg in unserer Nähe ausbricht?</p>" +
          "<p>Weihnachten hat eine Transformation zum Fest der Liebe hingelegt, Ostern aber ist zu sperrig. Ostern ist ein Durchbruch, oder es ist kein Ostern. Ostern ist ein Durchbruch, über uns hinaus, ein Eingestehen, dass ich mal raus muss aus diesem Alltag, dass ich mir nicht selbst genügen kann, dass ich mir nicht selbst alles machen kann, wenn ich den ganzen Tag nur nett und gut und aufgeschlossen bin und handle. Paulus würde diese selbstbefriedigende Moral als Mist bezeichnen, wie er es im Philipperbrief auch tat.</p>" +
          "<p>Ostern ist ein geschenkter Durchbruch. Ist das Bekenntnis, dass ich mehr bin als ein Haufen Materie, nämlich ein Mensch, der berührt werden kann, der erfahren kann, was ihm seine kühnste Phantasie nicht bieten kann, der in und durch Liebe so explodieren kann, dass er wirklich lebt, nicht nur eine selber gemachte Fassade seiner Hochanständigkeit und Bildung.</p>" +
          '<p>Im Evangelium haben wir diesen Schritt gehört. Johannes war dabei, er war der einzige, der unter dem Kreuz stand, er hat seinen Freund in den Tod begleitet, und nun steht er vor dem leeren Grab. Johannes wirft einen Blick in das leere Grab. "Er sah und glaubte". Hinter dieser so knappen Formulierung verbirgt sich eine Explosion im Herzen des Johannes.</p>' +
          "<p>Es ist nicht seine Hochanständigkeit, die ihn rettet. Er war auch am Gründonnerstag davongelaufen. Es ist die Erfahrung von etwas, das über ihn weit hinausreicht, die Erfahrung, dass Gott ist. Nur darum geht es erstmal, mehr nicht, dass Gott ist. Und dass Gott rettet, wie es der Namen Jesu übersetzt verspricht. Es geht um das Knacken meiner Schale, meiner harten Schale, in der ich mir das Leben so gut und anständig und seriös zurechtlege. Und nicht merke, dass diese Schale auf die Dauer zu dick wird, dass weder ich rauskomme, noch ein anderer reinkommt. Es ist, was wir die Sünde nennen, das Absondern, die Gewalt der Einsamkeit. Bei Johannes explodiert diese Schale mit einem Schlag. Er sah und glaubte, wenn wir heute soweit kämen, das wäre viel.</p>" +
          "<p>Heute an Ostern steht das Licht im Mittelpunkt, das Osterlicht. Ich wünsche Ihnen, dass dieses Licht in Händen, Sie spüren, dass sich da was verändert hat, weil mein Leben bei einem anderen aufgehoben ist.</p>" +
          "<p>(Pfarrer C. Steger, Schlosskirche Bayreuth)</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2023-04-09",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/weihnachten",
    "Weihnachten",
    [
      text(
        "<p>Das Fest von Weihnachten bringt in uns eine ganze Menge zum Schwingen. Und ganz offensichtlich kann sich ihm niemand entziehen. Vorfreude, Melancholie ob des wieder endenden Lebensjahres und der Ungewissheit der Zukunft, manchmal auch nur die Vorfreude auf den Tag danach, wenn es endlich vorbei ist. Tatsächlich können diese Tage eines schon, uns überfordern, uns auf die Grenzen unseres so stolzen aufgeklärten Menschseins hinweisen. An diesem Fest reibt sich der seiner selbst bewusste smarte Zeitgenosse an der Frage, was er eigentlich ist?! <strong>Wann ist er, besser wie lange ist er etwas „wert“, wann sollte er besser einsehen, dass er nur noch eine Belastung ist, die nichts mehr „nützt“ – die Diskussion der aktuellen Regierung um den assistierten Suizid macht die Türen weit auf zu einer Grundsatzfrage, wann wir was wert sind!? Wem gebe ich dann heuer in Zeiten der Knappheit von Medikamenten, die selten gewordenen Arzneien? Zu wem gehöre ich? Wer gehört zu mir?!</strong> Der Anfang des Johannesevangeliums bringt es auf den Punkt: <strong>Er kam in sein Eigentum, aber die Seinen nahmen ihn nicht auf.</strong></p>" +
          '<p>Hegesias, ein griechischer Philosoph des 3. Jahrhunderts v. Chr. trieb es soweit, dem Leben nur dann Wert zuzumessen, wenn man es ohne den geringsten Schmerz erleben könne, wenn nicht, dann solle man es ohne weiteres beenden, er bekam sogar den Beinamen: Peisithanatos, wörtlich, der zum Tod Überredende. "Freitod" ist ein Ausdruck bei uns, der auf das philosophische Werk <em>"Also sprach Zarathustra"</em> (1884) von Friedrich Nietzsche zurückgeht. Darin heißt es: <em>"Den freien Tod predige ich Euch, der nicht heranschleicht wie Euer grinsender Tod, sondern der da kommt, weil ich es will."</em></p>' +
          "<p>Mit einem solchen Denken geht auch eines einher: Eine Falle! Es ist eine für den Menschen typische Falle: wer unserer Eitelkeit schmeichelt, der kann sich seines Erfolges bei vielen von uns sicher sein. Und diese Falle ist enorm: Der Mensch tut so, als ob er tatsächlich autonom sei. Der Mensch ist kein in sich geschlossenes autonomes Individuum. Er ist kompatibel, offen für Gott, nach dem er sich bewusst oder unbewusst sehnt. Ja, ich behaupte, er braucht Gott, um Mensch zu sein. Wenn er das vergisst, wird seine Welt in Folge seiner gewollten Gottlosigkeit keine Spur menschlicher, wir brauchen Gott, um menschlich zu sein. Mensch, ein Wesen, das sich seiner Schönheit und Würde bewusst ist in dem Augenblick, in dem es sich seiner Gottebenbildlichkeit bewusst ist. Es ist müßig, sich all der Beispiele zu erinnern, bei denen Menschen in der Geschichte Gott los werden wollten und zum Tier mutierten, und ich bin mir bewusst, dass Tiere besser sein können als wir! Und dann wurde munter entschieden, was menschlich wertvoll ist und was nicht. Vorsicht, die Büchse der Pandora lässt grüßen, jeder kann sehr wohl in die Lage kommen, dass andere zu uns dann logisch sagen: Du, sieh es doch ein, Du nützt uns nichts mehr, steh nicht im Weg.</p>" +
          "<p>Der Mensch ist offen für Gott selbst. Er ist nicht in sich abgeschlossen, gleichsam autark, er kann sich weder selbst erschaffen, noch selbst erlösen. Das erlösende Wort, die erlösende Tat kommt immer von einem Du, das zu mir eben dieses Wort sagt: Du bist, Du bist schön, Du bist gut, Du bist mein Mensch. Da beginnt Erlösung, wir schenken sie menschlich sogar oft, vollendet schenkt sie allein Gott dem Menschen. Er ist auf Gott hin geschaffen, sein Menschsein sehnt sich mit allen Fasern seines Lebens nach dem Ganzen, gerade da, wo er sich als Teil, als Fragment, gerade als hinfälliges wahrnimmt.</p>" +
          "<p>In der Weihnachtszeit soll uns genau dieser Aspekt begleiten. <strong>Mensch, Du bist wer!</strong></p>" +
          "<p>Gerade in diesen Tagen überfällt uns dann auch unser ganzes Fragment-Sein, unsere Hilflosigkeit, wann immer wir allein sind. Beschämen wir uns nicht selbst, in der Meinung, uns klein zu machen, wenn wir dazu stehen, dass wir bruchstückhaft sind, dass wir Gottes bedürfen. Heben Sie heute nicht zu sehr den Kopf, voller menschlichem Stolz, dann sehen Sie nicht, dass auf dem Boden das Kind liegt, Gott da ist. Wer diese Hand Gottes im Kind von Bethlehem annimmt, der erfährt, dass er ganzer Mensch ist.</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2022-12-24",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page(
    "/veroeffentlichungen/1-advent",
    "1. Advent",
    [
      text(
        "<p>Johannes der Täufer ist eine adventliche und damit aktuelle Gestalt. Im Johannesevangelium, das keine Weihnachtserzählung kennt, sondern an seinem Anfang vielmehr ein Lied auf den göttlichen Logos/das Wort, das unter uns Fleisch werden soll, ist Johannes der Täufer in dieses Lied gleichsam hineingewoben – wenn auch mit einem etwas holprigen Einstieg. <strong>Ἐγένετο ἄνθρωπος: Es wurde ein Mensch, gesandt von Gott, sein Name Johannes (Joh 1,6)</strong> – so die wörtliche Übersetzung. <strong>Er war nicht selbst das Licht, er sollte nur Zeugnis ablegen für das Licht (Joh 1,8)</strong>, heißt es dann weiter. Das Wesen des Menschen Johannes wird zum einen klar unterschieden von Gott, zum anderen aber in Bezug zu Gott dargestellt, er ist Zeuge für das Licht. Da regt sich Widerspruch, wir Menschen sind „nur“ Zeugen für das Licht? Nicht selber Licht?</p>" +
          "<p><strong>Was der Mensch ist, wer er ist, ist keineswegs eine neue Frage.</strong> Vor 200 Jahren gab die Aufklärung den Menschen mit Nachdenken und Verstand Waffen in die Hand, sich vermeintlich aus dieser Abhängigkeit oder Zeugenschaft, wie sie vom Täufer geschildert wird, zu lösen, sich als Mensch selbst zu finden. <em>Sapere aude</em>, wage zu wissen, sei deiner selbst bewusst. In den vergangenen 200 Jahren hat diese Loslösung von diesem Gott zu einer säkularen Welt in diesen Breiten geführt. Die Folge war leider nicht das Paradies auf Erden, sondern Ideologien, die an die vakante Stelle Gottes getreten sind, Nationalismus, Biologismus, Totalitarismus usw. Der Platz Gottes wurde immer ausgefüllter, von einer echten „Befreiung“ kann man da nicht reden, nicht mal die, die heute noch immer mit der Brille der humanistischen Spätaufklärer jeden christlichen Einfluss auf unsere Zeit befreiend ausmerzen wollen. In unserer Zeit hat die Erfindung des Internets die Welt noch einmal revolutioniert, weil es global zusammenführte, man wird sie später wohl durchaus als eine der größten Wendepunkte der Menschen sehen. Die Kehrseite dieses kurzen Glücks sucht uns gerade heim.</p>" +
          "<p>Krisenzeiten hat es immer gegeben, auch weltumspannende, und wie immer ziehen sie gerade dort, wo es wie bei uns bis dahin wirtschaftlich nur aufwärts ging und wir uns an die Selbstverständlichkeit des Wohlstandes gewöhnt hatten, eine Frage zutage, die in diesem Johannesevangelium kurz und bündig gesagt wird: <em>Es wurde ein Mensch!</em> Was ist der Mensch, was macht mich zum Menschen? Was geben wir in die Zukunft für ein Menschenbild mit?</p>" +
          "<p>Johannes der Täufer wird als Mensch nur beschrieben im Hinblick auf Gott, also auf einen anderen. Der Evangelist stellt den Johannes als einen dar, der ganz aufgeht im Zeigen auf Jesus. Eine Anleitung zur Demut? Ein moralischer Zwang zur Demut? Obacht!</p>" +
          "<p>Die Demut ist eine wichtige und auch eine gefährliche Tugend. Es gibt Leute, die nicht zu sich selbst stehen können, sich immer an anderer anhängen, ohne Profil bleiben und nur nicht auffallen wollen. Sie geben sich demütig und verstecken damit ihre Mutlosigkeit. Sie sind die eigentlichen Schönlinge unserer Zeit, immer das sagen, was man hören will, immer glänzen wollen, das Goldstück auf dem Markt des Lebens. Das ist Schwäche. Oder aber die protzige Demut. sie benutzt ihre Einfachheit, ihre Bescheidenheit, um über andere zu herrschen. Ihnen zu zeigen, wie uneitel man doch ist, wie unbestechlich, diese „Demut“ wandelt wie ein lebendes schlechtes Gewissen bei ihren Zeitgenossen, und will doch nur eines, Macht ausüben mit ihrer Unbestechlichkeit.</p>" +
          "<p>Seit der Aufklärung zieht sich diese Art Demut wie ein roter Faden durch die herrschenden Klassen, vor allem in Staat und Kirche, ist sie Mittel der Propaganda, angefangen bei Friedrich II. (Begrabt mich bei meinen Hunden) oder Josef II., der Bilder von sich in der ganzen Monarchie verbreiten ließ, als er höchstselbst in Böhmen einen Acker pflügte, der dann später in einem schlichten Metallkasten beigesetzt wurde, direkt vor dem meterhohen Grabmal seiner Mutter Maria Theresia. Wer einmal davor steht, dem springt diese protzige Demut ins Gesicht.</p>" +
          '<p>Hinter der Demut des Täufers Johannes steckt eine Lebensweisheit, echtes Mensch-Sein. Jesus greift sie auf, wenn er sagt: <strong>"Wer an seinem Leben hängt, verliert es" (Joh 12,25)</strong>. Im erwähnten Johannesprolog heißt es über den Täufer Johannes: <strong>"Er war nicht selbst das Licht, er sollte nur Zeugnis ablegen für das Licht."</strong> Das "nur" in dem Satz ist falsch; eine irreführende Übersetzung, denn das Wörtchen steht nicht im Original: Zeuge für das Licht Gottes zu sein ist nie ein "nur", sondern das höchste Glück. Nie bin ich mir so nahe, nie so sehr ich selbst, als wenn ich aufhöre, den Schatten meiner selbst darzustellen. Für was und wen sind wir Zeugen? Für uns allein? Es kann eine adventliche Übung sein, das Leben so anzuschauen: für was und für wen stehe ich, bin ich Zeuge, Zeuge einer geglückten Partnerschaft oder Freundschaft. Nicht das Kreisen um mein Ich, wenn ich möglichst viele um mich an Festen rumhaben will, die sich mit mir die Zeit vertreiben und mich von mir selbst und einer inneren Leere ablenken, sollte uns fehlen. Dann geht das Ganze schon in die Richtung einer geistigen Selbstbefriedigung, bei der die anderen nur einen Zweck haben. Fehlen sollte uns vielmehr, wenn es wirklich niemanden geben sollte, der mir in diesen Tagen sagt, wie wichtig ich für ihn bin, der damit Zeugnis für mich ablegt.</p>' +
          "<p>Jede Krippe ist in gewisser Weise eine Liebeserklärung Gottes an mich! Gott wurde Mensch, auch wegen mir! Das macht mich zum Menschen. Zeuge für das Licht sein, das Gott in mein Leben bringt, oder – wenn es sein muss, allein für einen einzigen Menschen, das ist nie ein „nur“, sondern es spricht dafür, dass ich Mensch bin!</p>" +
          "<p>Ich wünsche Ihnen für die kommende Zeit dieses Glück zu spüren, Zeugin und Zeuge sein zu dürfen für einen Menschen, für den Sie wichtig sind!</p>" +
          "<p>(Pfarrer Dr. C. K. Steger, Schlosskirche Bayreuth)</p>",
      ),
    ],
    {
      collection: "reports",
      date: "2022-11-27",
      backLink: "/veroeffentlichungen/tiefergehen",
    },
  ),
  page("/mitmachen", "Die Mitgliedschaft bei uns", [
    text(
      "<ul>" +
        "<li>Es wird zwischen aktiven Mitgliedern und Fördermitgliedern unterschieden.</li>" +
        "<li>Aktives Mitglied kann jeder werden, der an der Universität Bayreuth als Student immatrikuliert ist oder Referendar bis zur zweiten Staatsprüfung ist. Mitglieder müssen bereit sein, die Vereinsziele zu fördern und dürfen nicht einer anderen politischen Organisation angehören, deren Ziele mit unseren Grundsätzen unvereinbar sind.</li>" +
        "<li>Fördermitglieder können alle nicht mehr aktiven Mitglieder sowie unsere Freunde und Förderer werden.</li>" +
        "<li>Es ist ein Mitgliedsbeitrag in Höhe von 15 Euro im Jahr zu entrichten, damit wir unsere satzungsgemäße Arbeit betreiben können.</li>" +
        "</ul>" +
        '<p>So wirst Du Mitglied: Einfach den Antrag <a href="/mitmachen/mitgliedsformular">hier runterladen</a>, ausfüllen und zur nächsten Veranstaltung mitbringen oder an <a href="mailto:info@rcds-bayreuth.de">info@rcds-bayreuth.de</a> schicken. Wir freuen uns immer über neue Mitglieder!</p>',
    ),
    text(
      '<h2><a href="/mitmachen/mitgliedsformular">Beitrittsformular</a></h2>',
    ),
    {
      type: "Images",
      props: {
        id: "",
        layout: "grid",
        enlarge: false,
        images: [
          {
            src: "/bayreuth/mitmachen-1.webp",
            href: "/mitmachen/mitgliedsformular",
            alt: "Hier geht’s zum Beitrittsformular",
            caption: "",
          },
        ],
      },
    },
  ]),
  page("/mitmachen/mitgliedsformular", "Mitgliedsformular", [
    downloads([
      [
        "Antrag auf Mitgliedschaft",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/Alte%20Elemente/Antrag%20auf%20Mitgliedschaft.pdf",
      ],
    ]),
  ]),
];
