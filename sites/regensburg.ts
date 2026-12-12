import { photos, page, text, downloads, list, profiles } from "./content";

export const regensburg = [
  page("/unser-vorstand", "Unser Vorstand", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Ein Verein wie der RCDS Regensburg lebt von seinen engagierten Mitgliedern. Mit der Lenkung der Geschicke unserer Gruppe ist der Vereinsvorstand betraut.</p>" +
          "<p>Der Vorstand des RCDS Regensburg wird jährlich auf der Mitgliederversammlung im Sommersemester gewählt. Er sammelt Ideen, plant Veranstaltungen, organisiert Events, erarbeitet die hochschulpolitischen Standpunkte und vertritt die Interessen des Vereins neben der Hochschule auch auf Landes- und Bundesebene des RCDS.</p>" +
          "<p>Wenn ihr Ideen für Veranstaltungen, hochschulpolitische Anliegen oder sonst etwas auf dem Herzen habt, ist der gesamte Vorstand jederzeit für euch da! Meldet euch gerne bei uns!</p>" +
          "<p>Beste Grüße</p>" +
          "<p>Eure Leonie Kaßeckert</p>" +
          "<p><em>Gruppenvorsitzende</em></p>",
        illustration: {
          src: "/regensburg/unser-vorstand-1.webp",
          alt: "Mitglieder des RCDS Regensburg vor dem Eingangsportal",
        },
        justify: true,
      },
    },
    profiles([
      {
        personId: "",
        name: "Leonie Kaßeckert",
        role: "Vorsitzende des RCDS Regensburg",
        biography:
          "<p>Studentin des Gymnasialen Lehramts Biologie und Englisch</p>",
        email: "gruppenvorsitzender@rcds-regensburg.de",
      },
      {
        personId: "",
        name: "Sophie Zandt",
        role: "Schatzmeisterin",
        biography:
          "<p>Studentin der Molekularen Medizin und Politikwissenschaft</p>",
        email: "schatzmeister@rcds-regensburg.de",
      },
      {
        personId: "",
        name: "Paul Michalke",
        role: "Stellvertretender Vorsitzender und Geschäftsführer",
        biography: "<p>Student der Geschichte</p>",
      },
      {
        personId: "",
        name: "Lea Borawski",
        role: "Stellvertretende Vorsitzende",
        biography:
          "<p><strong>Mitglied des Politischen Beirats des RCDS in Bayern e.V.</strong></p><p>Studentin der Germanistik, Anglistik, und Politikwissenschaft</p>",
      },
      {
        personId: "",
        name: "Laura Müller",
        role: "Beisitzerin und Beauftragte für Öffentlichkeitsarbeit und Soziale Medien",
      },
      { personId: "", name: "Felix Köppl", role: "Beisitzer und Justiziar" },
      {
        personId: "",
        name: "Antonio Dorner",
        role: "Beisitzer und Schriftführer",
      },
      { personId: "", name: "Julius Hammer", role: "Beisitzer" },
      { personId: "", name: "Ann-Kathrin Grünhäuser", role: "Beisitzer" },
      { personId: "", name: "Linus Eufinger", role: "Beisitzer" },
      { personId: "", name: "Kilian Fischer", role: "Beisitzer" },
      { personId: "", name: "Joseph Mörtl", role: "kooptiert" },
      { personId: "", name: "Stephanie Sedlbauer", role: "kooptiert" },
      { personId: "", name: "Isa Wagner", role: "kooptiert" },
      { personId: "", name: "Simon Mehler", role: "kooptiert" },
    ]),
  ]),
  page("/aktuelles", "Aktuelles - Neuigkeiten und Termine", [
    text(
      "<p>Hier erfahrt ihr von Neuigkeiten an der Universität und unseren Veranstaltungen, die wir für euch planen.<br>Zu unseren Stammtischen, welche traditionell am ersten Mittwoch eines jeden Monats in der Vorlesungszeit stattfinden, ist natürlich jeder herzlich willkommen!</p>",
    ),
    text("<p>Aktuell sind keine Termine vorhanden.</p>", "Termine"),
    list("events", "Veranstaltungsarchiv"),
  ]),
  page(
    "/aktuelles/events-details/hochschulwahl-2026",
    "Hochschulwahl 2026",
    [
      text(
        "<p>Die Hochschulwahlen 2026 finden vom <strong>10. bis 17. Juni</strong> statt.</p>" +
          '<p><a href="/aktuelles">Hier</a> kommt ihr zu unseren Kandidaten, unserem Programm, und dem Wahlportal.</p>',
      ),
    ],
    {
      date: "2026-06-10",
      location: "Universität Regensburg",
      collection: "events",
      backLink: "/aktuelles",
      endDate: "2026-06-17",
    },
  ),
  page(
    "/aktuelles/events-details/online-seminar-mieten-kaufen-bauen",
    "Online-Seminar: Mieten, kaufen, bauen?",
    [
      photos(
        "RCDS Regensburg und Hanns-Seidel-Stiftung",
        "/regensburg/online-seminar-mieten-kaufen-bauen-1.webp",
      ),
      text(
        "<p><strong>von 17:15 - 18:45 Uhr auf Webex</strong></p>" +
          "<p><strong>in Zusammenarbeit mit der Hanns-Seidel-Stiftung</strong></p>" +
          "<p>Das Angebot von RCDS Regensburg und der Hanns-Seidel-Stiftung ist es, euch einen Überblick über den grundsätzlichen Weg in die eigenen vier Wände zu geben und zu diskutieren, was ihr vor, während und nach dem Kauf oder Bau eines Eigenheims beachten müsst. Dies ist unser praxisorientierter Beitrag zur damit verbundenen Diskussion um den oft angepriesenen privaten Vermögensaufbau in jungen Jahren.</p>" +
          '<p>Die Einladung findet ihr <a href="https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_regensburg/PDFs/Einladung_HSS-RCDS_mieten%2Ckaufen%2Cbauen.pdf">hier</a>! Zur Anmeldung geht es <a href="https://www.hss.de/veranstaltungen/online-seminar-next-generation-mieten-kaufen-bauen-3210302868/">hier</a>!</p>',
      ),
    ],
    {
      date: "2021-04-28",
      location: "Webex",
      collection: "events",
      backLink: "/aktuelles",
      time: "17:15",
      endTime: "18:45",
    },
  ),
  page("/wir", "Wer sind wir?", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Der RCDS ist der <strong>größte</strong> und auch <strong>älteste politische Studentenverband in Deutschland</strong>. Dazu gehören über 100 Hochschulgruppen an Universitäten, Fachhochschulen und Berufsakademien. Insgesamt haben wir rund 8.000 Mitglieder bundesweit. 2.000 Mitglieder davon entfallen dabei schon auf den Freistaat Bayern. Alle Studenten sind bei uns willkommen, unabhängig von ihrer Studienwahl.</p>" +
          "<p>Wir sind ein <strong>parteiunabhängiger</strong> Studentenverband und eigenständig in unserer Organisation. Trotzdem sind wir aber eine Hochschulpartei <strong>mit christlich-sozialen und christlich-demokratischen Wurzeln</strong>. Einerseits die politische Nähe, andererseits die organisatorische Unabhängigkeit mag erst einmal widersprüchlich klingen. Im Klartext bedeutet das aber, dass du Dich mit den grundlegenden Werten der CSU/CDU identifizieren solltest, jedoch längst nicht mit allen Standpunkten und Köpfen der Parteien übereinstimmen musst. Denn wir nehmen als politische Hochschulgruppe nur ein <strong>hochschulpolitisches Mandat</strong> wahr. Allgemeinpolitische Überzeugungen stehen im Hintergrund.</p>" +
          "<p>Das führt zu einem interessanten <strong>Spektrum an Meinungen und Ansichten</strong>, die im regen Austausch miteinander stehen und so das Vereinsleben bereichern. Wie einst passend in einer RCDS-Publikation zu unserem Selbstverständnis zu lesen war: <strong>„Der RCDS bekennt politisch Farbe, ohne deshalb parteipolitischer Engstirnigkeit zu verfallen.“</strong></p>",
        justify: true,
      },
    },
    photos(
      "Mitglieder des RCDS Regensburg",
      "/regensburg/wir-1.webp",
      "/regensburg/wir-2.webp",
    ),
  ]),
  page("/geschichte", "Unsere Geschichte", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Der RCDS ist nach dem Ende des Zweiten Weltkrieges aus einzelnen christlich-demokratischen Hochschulgruppen hervorgegangen. Diese bildeten sich nach 1945 zunächst vor allem in der damaligen sowjetisch besetzten Zone und entwickelten sich schnell zu Zentren des Widerstands gegen die Hochschulpolitik der SED.</p>" +
          "<p>Später, als die hochschulpolitischen Gruppen dort verboten wurden, konzentrierte sich die Arbeit zunehmend auf die drei westlichen Besatzungszonen, also auf die damalige Bundesrepublik und Berlin. Dies geschah aus der Überzeugung heraus, dass gerade nach dem zweiten Weltkrieg und der Diktatur des „Dritten Reiches“ eine aktive Teilnahme der Jungakademiker am politischen Leben dringend nötig sei. Es dauerte allerdings bis 1951, bis der Bundesverband des RCDS gegründet werden konnte. Zielsetzung des Verbandes war die Vertiefung der geistigen Grundlagen einer Politik aus christlich-sozialer Verantwortung und das Ziel, Akademiker für die christlich-demokratische Bewegung zu gewinnen. In den folgenden Jahren entwickelte sich der RCDS schnell zum stärksten Studentenverband der BRD. Seit jeher verstand sich der RCDS als vordenkende Gruppe in der Politik, die sich stets einen kritischen Geist bewahren will.</p>",
        justify: true,
      },
    },
  ]),
  page("/veranstaltung", "Unsere Veranstaltungen", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "Regensburger Events",
        body:
          "<p>In Regensburg besteht unsere Hauptarbeit aus drei wichtigen Events: der Feuerzangenbowle im Dezember, der gemeinsame Besuch der Regensburger Maidult und der Hochschulwahlkampf, meist im Juni oder Juli.</p>" +
          "<p>Bei der <strong>Feuerzangenbowle</strong> im Wintersemester verkaufen wir Glühwein und Bowle an die Teilnehmer, mit der sie sich dann den gleichnamigen Filmklassiker anschauen können. Das Event wird von einem Trinkspiel begleitet, nach dem jedes Mal getrunken werden muss wenn der Name des Protagonisten „Pfeiffer“ fällt.</p>" +
          "<p>Im <strong>Hochschulwahlkampf</strong> unterstützen und bewerben wir mit Plakaten, Flyern, Wahl-Gimmicks und anderen Materialien unsere Kandidaten für Senat und Konvent. Dabei wird jede helfende Hand gebraucht!</p>" +
          "<p>Bei dem Besuch der Regensburger <strong>Maidult</strong> laden wir auch andere RCDS-Gruppen ein und reservieren mehrere Tische auf der Dult. Mit dem obligatorischen After-Dult-Programm kannst du dich auf einen langen und spaßigen Abend gefasst machen. Abgesehen davon finden <strong>während der Vorlesungszeit jeden ersten Mittwoch im Monat regelmäßige Stammtische</strong> statt. Wir halten dich über unsere Whatsapp-Gruppe und natürlich auf der <strong>Website</strong> immer auf dem Laufenden!</p>",
        illustration: {
          src: "/regensburg/veranstaltung-1.webp",
          alt: "Vorführung der Feuerzangenbowle im Hörsaal",
        },
        justify: true,
      },
    },
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "Bayernweite Veranstaltungen",
        body:
          "<p>Um den regen Austausch innerhalb der Gruppen zu gewährleisten, werden regelmäßig überregionale Veranstaltungen des RCDS Bayern angeboten, welche es den Mitgliedern ermöglichen sollen, inhaltliche Anregungen zu sammeln und zahlreiche Kontakte zu knüpfen. Dem RCDS Bayern gelingt es zudem häufig, bekannte Politiker und Ehrengäste einzuladen, mit denen man dabei auch die Möglichkeit hat persönlich ins Gespräch zu kommen. Dabei reisen wir regelmäßig zu <strong>Landesausschüssen (LAs)</strong> in anderen Hochschulstandorten Bayerns, wo über Anträge zur Hochschulpolitik entschieden wird.</p>" +
          "<p>Auch der Spaß darf dabei natürlich nicht zu kurz kommen, weshalb wir jährlich gemeinsam das <strong>Oktoberfest</strong> oder andere Volksfeste besuchen. Jedes Jahr im Frühjahr findet außerdem die <strong>Landesdelegiertenversammlung</strong> (LDV) auf Kloster Banz in Oberfranken statt. Allein schon wegen der schönen Lage des Klosters und des eindrucksvollen Tagungsgebäudes lohnt sich eine Teilnahme. Auch der <strong>Winterball</strong> in Passau ist ein Highlight des RCDS-Lebens. Dabei laden die Kollegen vom RCDS Passau zum Ball auf ein Festschiff ein, mit dem wir nachts über die Donau fahren.</p>",
        illustration: {
          src: "/regensburg/veranstaltung-2.webp",
          alt: "Mitglieder des RCDS Regensburg beim Passauer Winterball",
        },
        justify: true,
      },
    },
  ]),
  page("/organisation", "Was machen wir?", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Naturgemäß ist die <strong>Hochschul- und Bildungspolitik</strong> der Schwerpunkt unserer politischen Arbeit. Die Zukunft von Bildung und Ausbildung darf nicht über unsere Köpfe hinweg entschieden werden. Schließlich betreffen hochschulpolitische Entscheidungen uns Studenten direkt. Deshalb ist es unerlässlich, dass wir Studenten für unsere Meinung eintreten und gemeinsam an der Verbesserung unserer Universität arbeiten. Der RCDS in Bayern gibt den Studenten eine starke Stimme zur Verbesserung der Studienbedingungen an Bayerns Hochschulen. Und wir finden auch Gehör: In der Vergangenheit konnten wir als RCDS mit unseren Ideen, Vorschlägen und Forderungen auch <strong>politische Entscheidungen beeinflussen</strong>, da wir als Gesprächspartner und junge, akademische Stimme Gehör finden.</p>" +
          "<p>An den Hochschulen setzen wir uns vor Ort aktiv für die <strong>Anliegen der Studenten</strong> und eine <strong>moderne sowie zukunftsfähige Hochschulpolitik</strong> ein. Dabei sprechen wir den Studenten nicht die <strong>Eigenverantwortung</strong> für ihr Studium ab. Bestehende Probleme müssen jedoch <strong>pragmatisch</strong> gelöst werden. Für die Verteidigung dieser Ansichten stellen wir an der Universität Regensburg jährlich zur Hochschulwahl Kandidaten für den Konvent (Studentenparlament) und den Senat (Zentrales Beschlussorgan der Universität) auf.</p>",
        justify: true,
      },
    },
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "Wie sind wir organisiert?",
        body:
          "<p>Jedes einzelne Mitglied ist Mitglied der Gruppe am Hochschulort und jede Hochschulgruppe ist Mitglied im Landesverband Bayern (RCDS in Bayern e.V.). Die landesweite Organisation leistet wichtige Koordinationsarbeit, um eine effektive Interessenvertretung aller Studenten zu gewährleisten. Außerdem ist jede Gruppe sowie der Landesverband Bayern auch Mitglied im Bundesverband des RCDS. Bei uns in Regensburg sieht die Organisation des RCDS wie folgt aus: Unser <strong>RCDS-Vorstand</strong> besteht aus einem Vorsitzenden, einem Schatzmeister, drei stellvertretenden Vorsitzenden und bis zu acht Beisitzern. Sie sind für die Organisation der Vereinsangelegenheiten, die Umsetzung der Beschlüsse der Mitgliederversammlung und das politische Tagesgeschäft zuständig. Diese Mitgliederversammlung wird von allen Mitgliedern des Vereins gebildet und tagt einmal im Semester, wobei die Mitgliederversammlung im Sommersemester alljährlich den Vorstand wählt.</p>" +
          "<p>Außerdem sind einige unserer <strong>Mitglieder im Studentischen Konvent</strong> vertreten, dem Studentenparlament der Uni Regensburg. Der Konvent wählt den Studentischen Sprecherrat (das ist so etwas wie die studentische Regierung) und studentische Vertreter in universitäre Ausschüsse (z.B. Sportausschuss, Haushaltsausschuss etc.). Außerdem gibt der Konvent die Grundlagen der studentischen Arbeit in Form von Anträgen vor, die dann der Sprecherrat umzusetzen hat. Die Sitzungen des Konvents sind öffentlich, d.h. hier kann jeder vorbeischauen und zuhören und sein Antragsrecht als Student der Uni wahrnehmen.</p>" +
          "<p>Wenn du mehr Interesse an den Details der Vorstandsarbeit oder der hochschulpolitischen Arbeit hast, dann kannst du jederzeit mit unseren Vertretern sprechen.</p>",
        justify: true,
      },
    },
  ]),
  page("/hochschulpolitik", "Wir für euch in den Gremien der Uni Regensburg", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body: '<blockquote><p>"Die Studierenden wirken in der Hochschule durch ihre gewählten Vertreterinnen und Vertreter in den Hochschulorganen nach Maßgabe dieses Gesetzes mit."</p></blockquote>',
        attribution: "Art. 27 Abs. 1 Satz 1 BayHIG",
      },
    },
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body: "<p>Als studentische Hochschulgruppe wirkt auch der RCDS in den Selbstverwaltungsgremien der Universität Regensburg mit. Wir setzen uns im Studentischen Konvent, dem Senat, Hochschulrat und diversen Kommissionen und Ausschüssen für eure Belange ein - und das ideologiefrei und pragmatisch. Wir stehen für eine Hochschule, an der ein freier akademischer Diskurs im Zentrum steht und die die besten Voraussetzungen für Studium und Lehre bildet.</p>",
        justify: true,
      },
    },
    text(
      "<h3>Senat und Hochschulrat</h3>" +
        "<p>Der <strong>Senat</strong> hat eine Vielzahl von Aufgaben. Er bestimmt zum Beispiel <strong>Forschungsschwerpunkte</strong>, beschließt Vorschläge für die <strong>Einrichtung, Änderung und Aufhebung von Studiengängen</strong> oder nimmt zu den Vorschlägen zur <strong>Berufung neuer Professoren</strong> Stellung.</p>" +
        "<p>Der <strong>Hochschulrat</strong> besteht neben den gewählten Senatsmitgliedern noch aus externen Personen aus Wissenschaft und Kultur. Der Hochschulrat <strong>wählt</strong> unter anderem den <strong>Uni-Präsidenten</strong> und die weiteren Mitglieder der <strong>Hochschulleitung</strong> (nicht den Kanzler) und entscheidet über deren Abwahl, beschließt über die <strong>Einrichtung, Änderung und Aufhebung von Studiengängen</strong> und stellt den <strong>Körperschaftshaushalt</strong> fest.</p>" +
        "<h3>Studentischer Konvent</h3>" +
        '<p>Der <strong>Studentische Konvent</strong> ist die offizielle studentische Vertretung und sozusagen das "<strong>Parlament</strong>" der Studenten an der Universität Regensburg. Er wird jedes Jahr in den Hochschulwahlen von den Studenten gewählt. Aufgabe ist es, der <strong>Studentenschaft eine Stimme zu geben</strong> und sie zu vertreten, sowie im Sinne der Studentenschaft <strong>Diskussionen zu führen</strong> und <strong>Beschlüsse zu fassen</strong>. Außerdem <strong>wählt</strong> der Konvent den <strong>Studentischen Sprecherrat</strong>, das ausführende Organ der studentischen Vertretung.</p>' +
        "<p><strong>Für den RCDS sitzen in der Legislaturperiode 2025/2026 im Konvent: Ludwig Schröder, Paul Michalke, Lea Borawski, und Gregor Terboven.</strong></p>" +
        "<p>Der RCDS ist Oppositionsführer im Studentischen Konvent.</p>" +
        "<h3>Ausschüsse und Kommissionen</h3>" +
        "<p>Folgende RCDS-Mitglieder sind studentische Mitglieder in den Ausschüssen und Kommissionen der Uni Regensburg:</p>" +
        "<p><strong>Wahlausschuss:</strong> Paul Michalke</p>",
      "Der RCDS in den studentischen Gremien",
    ),
  ]),
  page(
    "/mitmachen/wie-kannst-du-dich-engagieren",
    "Wie kannst du dich bei uns engagieren?",
    [
      {
        type: "TextBlock",
        props: {
          id: "",
          heading: "",
          body:
            "<p>Uns eint die Überzeugung, dass ein Studium mehr ist als nur die bloße Beschäftigung mit dem Studienfach. Gerade die Universitäten bieten viel Freiraum für Engagement, den man zu Zwecken der <strong>persönlichen Weiterentwicklung</strong> nutzen sollte. So können viele Dinge erlernt werden, die im Studium zu kurz kommen. Unsere Mitglieder können in verschiedenen Bereichen der RCDS-Arbeit <strong>Verantwortung übernehmen</strong> und sich so <strong>„soft skills“ aneignen</strong>. Beispielsweise im Bereich Finanzen, bei der Veranstaltungsorganisation, beim Erstellen von Publikationen, Wahlplakaten, der Betreuung unseres Internetauftritts und der Social-Media-Kanäle, im Wahlkampf, und natürlich mit der Einbringung von hochschulpolitischen Ideen.</p>" +
            "<p>Eine besondere Möglichkeit des Engagements stellt die Wahrnahme <strong>hochschulpolitischer Ämter</strong> dar. Wenn du Freude an der Debatte hast, für deine Ansichten rhetorisch eintreten willst und ein dickes Fell hast, dann kannst du für den RCDS Regensburg als Mitglied des <strong>Studentischen Konvents</strong> kandidieren. Dort kannst du mit den Mitgliedern anderer Hochschulgruppen und den Fachschaften auf Tuchfühlung gehen und über Anträge Veränderungen im universitären Alltag durchsetzen. Ebenso kannst du als einer von vier studentischen Vertretern für den <strong>Senat</strong> kandidieren und dort zusammen mit den Vertretern der Professoren und Mitarbeiter wichtige Entscheidungen treffen (z.B. die Berufung von Professoren). Da wir als Studenten einen Großteil unserer Zeit an der Uni verbringen, wollen wir versuchen diese Zeit so angenehm wie möglich zu gestalten.</p>",
          illustration: {
            src: "/regensburg/wie-kannst-du-dich-engagieren-1.webp",
            alt: "Mitglieder des RCDS Regensburg am Infostand",
          },
          justify: true,
        },
      },
      {
        type: "TextBlock",
        props: {
          id: "",
          heading: "Neugierig?",
          body:
            "<p>Wenn wir die Neugier in dir geweckt haben, laden wir dich herzlich ein, uns kennenzulernen!</p>" +
            '<p>Schau doch zum Beispiel ganz unverbindlich mal bei einem unserer Stammtische vorbei! Termine und Zugangsdaten gibt\'s auf Social Media, unserer <a href="/">Startseite</a> oder unter "<a href="/aktuelles">Aktuelles</a>"!</p>' +
            '<p>Oder schreib uns einfach eine Nachricht über eine unserer <a href="/kontakt">Kontaktmöglichkeiten</a>. Wir freuen uns auf dich!</p>' +
            "<p><strong>Oder noch besser gleich...</strong></p>" +
            "<h2>Mitglied werden!</h2>" +
            '<p><a href="/mitmachen/mitglied-werden">Weiterlesen … Mitglied werden!</a></p>',
          justify: true,
        },
      },
    ],
  ),
  page("/mitmachen/mitglied-werden", "Mitglied werden!", [
    text(
      "<p>Mit ca. 8.000 Mitgliedern an 100 Hochschulen bundesweit ist der RCDS der größte Studentenverband Deutschlands. Über 150 aktive Mitglieder entfallen dabei alleine auf den RCDS Regensburg!</p>" +
        "<p>Möchtest du...</p>" +
        "<ul>" +
        "<li><p>einer von diesen über 150 Regensburger RCDS'lern sein?</p></li>" +
        "<li><p>neue Leute kennenlernen?</p></li>" +
        "<li><p>dich im hochschulpolitischen Bereich engagieren?</p></li>" +
        "<li><p>die Universität als einen Ort der Forschung und Lehre ohne ideologisch aufgeladene Diskussionen gestalten?</p></li>" +
        "<li><p>alles über die Hochschulpolitik der Uni aus erster Hand erfahren?</p></li>" +
        "<li><p>in geselliger Runde mitdiskutieren?</p></li>" +
        "<li><p>dir soft-skills aneignen?</p></li>" +
        "<li><p>vielleicht sogar hochschulpolitische Ämter wahrnehmen?</p></li>" +
        "<li><p>...oder einfach durch eine Mitgliedschaft zeigen, hinter welchen Ideen und Werten du stehst?</p></li>" +
        "</ul>" +
        "<p><strong>Dann bist du genau richtig bei uns!</strong></p>" +
        '<p>Einfach unseren Mitgliedsantrag ausfüllen, unterschreiben und an <a href="mailto:info@rcds-regensburg.de">info@rcds-regensburg.de</a> schicken!</p>' +
        "<p><strong>Wir freuen uns auf dich!</strong></p>",
    ),
    downloads(
      [
        [
          "Den Mitgliedsantrag gibt's hier zum Download!",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_regensburg/Mitgliedsantrag_neu.pdf",
        ],
      ],
      "Mitgliedsantrag",
    ),
  ]),
  page(
    "/meta/gewinnspiele",
    "Allgemeine Teilnahmebedingungen für die Teilnahme an Gewinnspielen",
    [
      text(
        "<p>Die folgenden Allgemeinen Teilnahmebedingungen gelten für die Teilnahme an allen von</p>" +
          "<p>RCDS Regensburg e.V.<br>c/o Ludwig Schröder<br>Malvenweg 6<br>84032 Landshut</p>" +
          '<p>Mail: <a href="mailto:info@rcds-regensburg.de">info@rcds-regensburg.de</a><br>Homepage: <a href="/">https://www.rcds-bayern.de/regensburg/</a><br>Instagram: <a href="https://www.instagram.com/rcds.uni.regensburg/">https://www.instagram.com/rcds.uni.regensburg/</a><br>Facebook: <a href="https://www.facebook.com/RCDSRegensburg/">https://www.facebook.com/RCDSRegensburg/</a></p>' +
          "<p>Registergericht: Amtsgericht Regensburg<br>Registernummer: VR 76<br>Vertretungsberechtigt: Hannes Steiger und Michael Ebertseder</p>" +
          "<p>(nachfolgend „RCDS Regensburg“) veranstalteten Gewinnspielen, soweit im betreffenden Gewinnspiel und dessen gesonderten Informationen nicht etwas anderes bestimmt wird.</p>",
      ),
      text(
        "<p>An dem jeweiligen Gewinnspiel sind alle Personen zur einmaligen Teilnahme berechtigt, die zum Zeitpunkt ihrer Teilnahme das 18. (achtzehnte) Lebensjahr vollendet haben.</p>" +
          "<p>Vorstandsmitglieder des RCDS Regensburg und der Kooperationspartner, die die Gewinne zur Verfügung stellen, sowie deren Angehörige sind von der Teilnahme ausgeschlossen.</p>" +
          "<p>Die Ermittlung der Gewinner erfolgt nach Teilnahmeschluss im Rahmen einer auf dem Zufallsprinzip beruhenden Verlosung unter allen Teilnehmern. Ist das Gewinnspiel mit einer Aufgabe verknüpft, kommen ausschließlich diejenigen Teilnehmer in die Verlosung, welche die Aufgabe korrekt durchgeführt haben. Weder aus der korrekten Durchführung der Aufgabe noch anderweitig entsteht in irgendeiner Form ein Anspruch auf den Gewinn. <strong>Der Rechtsweg ist ausdrücklich ausgeschlossen.</strong></p>",
        "Teilnahmeberechtigung",
      ),
      text(
        "<p>Die genauen Teilnahmemodalitäten sind unmittelbar den gesonderten Informationen des jeweiligen Gewinnspiels zu entnehmen. Die Teilnahme erfolgt, indem die jeweiligen Aufgaben bzw. Bedingungen des einzelnen Gewinnspiels erfüllt werden. Die Teilnahme hat innerhalb der im Gewinnspiel genannten Frist zu erfolgen.</p>",
        "Teilnahmemodalitäten",
      ),
      text(
        "<p>Die Gewinner werden von einem Vorstandsmitglied des RCDS Regensburg nach der Gewinnentscheidung (über E-Mail, Telefon, Instagram etc.) per persönlicher Nachricht kontaktiert und nach der Postadresse (Anschrift) zur Gewinnübermittlung gefragt. Darüber hinaus wird der Name des Gewinners in anonymisierter Form über die jeweilige Plattform öffentlich bekannt gegeben. Mit dieser Form der Veröffentlichung sowie der persönlichen Kontaktaufnahme zur Gewinnbenachrichtigung erklärt sich der Teilnehmer mit seiner Teilnahme ausdrücklich einverstanden. Meldet sich der Gewinner nicht innerhalb von 7 Werktagen zurück, wird ein neuer Gewinner ermittelt und der Anspruch auf den Gewinn entfällt.</p>",
        "Benachrichtigung und Bekanntgabe des Gewinners",
      ),
      text(
        "<p>Der RCDS Regensburg hat das Recht, Teilnehmer von dem Gewinnspiel nachträglich auszuschließen, insbesondere wenn die Teilnehmer den Teilnahmevorgang oder die Aktion manipulieren bzw. dieses versuchen und/oder sie gegen die Teilnahmebedingungen verstoßen.</p>",
        "Ausschlussmöglichkeit/Verhaltensregeln",
      ),
      text(
        "<p>Jede Haftung des RCDS Regensburg für das Bestehen der technischen Voraussetzungen der rechtzeitigen Teilnahme am Gewinnspiel oder der Versendung des Gewinns (ständiger Zugang der Internetseiten, auf denen die Teilnahme möglich ist, oder Versendung der Preise durch Transportunternehmen) ist ausgeschlossen. Das Gleiche gilt für Schäden, die durch unrichtige Inhalte, Verlust oder Löschung von Daten oder Viren verursacht wurden.</p>" +
          "<p>Mit Aushändigung des Gewinns ist der RCDS Regensburg von jeglicher Verpflichtung befreit, sofern sich nicht aus diesen Regelungen schon ein früherer Zeitpunkt ergibt. Der RCDS Regensburg haftet nicht für Sach- oder Rechtsmängel des jeweiligen Gewinns.</p>",
        "Haftung",
      ),
      text(
        "<p>Gewinnspiele, die auf Facebook, Instagram oder vergleichbaren Plattformen stattfinden, werden in keinerlei Weise von diesen oder ihren Partnern gesponsert, unterstützt oder verwaltet oder stehen anderweitig mit ihnen in Verbindung. Die Gewinnspiele begründen keinerlei Rechtsansprüche gegenüber den Plattformbetreibern und seinen Partnern. Die Teilnehmer sind verpflichtet, sich an die Community-Richtlinien der Plattformbetreiber zu halten.</p>" +
          "<p>Alle Beiträge, die gegen diese Richtlinien verstoßen, werden disqualifiziert.</p>",
        "Plattformbetreiber",
      ),
      text(
        "<p>Erhebung und Verwendung personenbezogener Daten.</p>" +
          "<p>Im Rahmen des jeweiligen Gewinnspiels werden nur personenbezogene Daten der Teilnehmer erhoben, die zur Durchführung des Gewinnspiels benötigt werden (bspw. Vor- und Nachname, Geburtsdatum, E-Mail-Adresse, Anschrift des Gewinners). Diese Daten werden ausschließlich für die Durchführung der Aktion verwendet und unverzüglich nach Beendigung des Gewinnspiels gelöscht. Darüber hinaus werden persönliche Daten nicht gespeichert oder in sonstiger Form ausgewertet oder weitergegeben.</p>" +
          "<p>Regensburg, 06.09.2023</p>",
        "Datenschutzerklärung",
      ),
    ],
  ),
  page(
    "/aktuelles/events-details/tanzkurs-197",
    "Tanzkurs",
    [
      photos(
        "Einladung zum Tanzkurs am 29. November 2024 in Regensburg",
        "/regensburg/tanzkurs-197-1.webp",
      ),
      text(
        "<p>Der Passauer Winterball steht vor der Türe und wir laden herzlich zum Tanzkurs am Freitag, den 29.11.2024 um 19:00 Uhr bei der K.D.St.V. Rupertia Regensburg (Am Römling 12, 93047 Regensburg) ein.</p>" +
          "<p>‼️Wir bitten zu beachten: Die Anmeldung erfolgt nicht pärchenweise, sondern nur pro Person. Etwaige Begleitpersonen müssen sich somit auch einzeln anmelden.‼️</p>" +
          '<p>Die Anmeldung erfolgt verbindlich online unter <a href="https://forms.gle/oNFKtzFud66bcVkAA">diesem Link</a>. Alle verfügbaren Plätze werden nach dem Windhund-Prinzip vergeben.<br>Der Tanzkurs ist kostenfrei.</p>' +
          "<p>Wir freuen uns auf euch und einen schönen Abend in Regensburg!</p>",
      ),
    ],
    {
      date: "2024-11-29",
      location:
        "K.D.St.V. Rupertia Regensburg, Am Römling 12, 93047 Regensburg",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
    },
  ),
  page(
    "/aktuelles/events-details/gemeinsamer-eislaufabend",
    "Gemeinsamer Eislaufabend",
    [
      photos(
        "Blick über die Steinerne Brücke auf den Regensburger Dom",
        "/regensburg/gemeinsamer-eislaufabend-1.webp",
      ),
      text(
        "<p><strong>um 20:00 Uhr</strong></p>" +
          "<p><strong>Einlass ab 19:30 Uhr</strong></p>" +
          "<p>In der Donau-Arena Regensburg. Wir freuen uns auf einen letzten gemeinsamen Abend mit euch in diesem Jahr!</p>" +
          "<p><strong>!! FÜR DEN ZUGANG GILT 2G+ !!</strong></p>",
      ),
    ],
    {
      date: "2021-12-21",
      location: "Donauarena",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:30",
      endTime: "21:30",
    },
  ),
  page(
    "/aktuelles/events-details/interne-feuerzangenbowle",
    "Interne Feuerzangenbowle",
    [
      photos(
        "Mitglieder des RCDS Regensburg am Glühweinstand",
        "/regensburg/interne-feuerzangenbowle-1.webp",
      ),
      text(
        "<p><strong>Um 19:00 Uhr</strong></p>" +
          "<p>Ganz ohne unsere klassische FZB soll dieses Jahr nicht zu Ende gehen! Als kleinen Trost möchten wir unsere Mitglieder gerne zu einer RCDS-internen Filmvorführung des Klassikers „Die Feuerzangenbowle“ mit entsprechender Verpflegung einladen.</p>" +
          '<p>Die Einladung findet ihr <a href="https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_regensburg/PDFs/Einladung%20FZB%2021.pdf">hier</a>!</p>' +
          "<p>Die Anmeldung zur Veranstaltung findet ihr gleich unter dieser Terminankündigung am Ende der Startseite!</p>" +
          "<p>Wir freuen uns auf euch!</p>",
      ),
    ],
    {
      date: "2021-12-01",
      location: "Am Römling 12, Regensburg",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
      endTime: "23:00",
    },
  ),
  page(
    "/aktuelles/events-details/bundestagswahl-2021-gespraech-mit-peter-aumer-mdb",
    "Bundestagswahl 2021: Gespräch mit Peter Aumer MdB",
    [
      photos(
        "Peter Aumer MdB",
        "/regensburg/bundestagswahl-2021-gespraech-mit-peter-aumer-mdb-1.webp",
      ),
      text(
        "<p><strong>um 19:00 Uhr</strong></p>" +
          "<p><strong>über Zoom</strong></p>" +
          "<p>Der Abend wird, wie bei einem Stammtisch üblich, ein zwangloser, gemütlicher Austausch; natürlich reden wir auch über die Bedeutung der Wahl für uns Studenten und all die anderen Themen, die euch interessieren! Wir freuen uns auf einen interessanten und informativen Austausch!</p>" +
          '<p>Zoom-Meeting beitreten<br><a href="https://uni-regensburg.zoom.us/j/66037957908">https://uni-regensburg.zoom.us/j/66037957908</a></p>' +
          "<p>Meeting-ID: 660 3795 7908</p>",
      ),
    ],
    {
      date: "2021-09-21",
      location: "Zoom",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
      endTime: "20:30",
    },
  ),
  page(
    "/aktuelles/events-details/csu-rcds-live-mit-dr-markus-soeder",
    "CSU/RCDS-LIVE mit Dr. Markus Söder",
    [
      photos(
        "Logo des RCDS Bayern",
        "/regensburg/csu-rcds-live-mit-dr-markus-soeder-1.webp",
      ),
      text(
        "<p><strong>ab 18:00</strong></p>" +
          "<p>http://www.csu.de/rcds-live</p>",
      ),
    ],
    {
      date: "2021-09-06",
      collection: "events",
      backLink: "/aktuelles",
      time: "18:00",
    },
  ),
  page(
    "/aktuelles/events-details/neumitgliederempfang",
    "Neumitgliederempfang des Landesverbandes",
    [
      photos(
        "Videokonferenz auf einem Laptop",
        "/regensburg/neumitgliederempfang-1.webp",
      ),
      text(
        "<p><strong>um 19:00 Uhr</strong></p>" + "<p>nähere Infos folgen!</p>",
      ),
    ],
    {
      date: "2021-04-26",
      location: "Zoom",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
    },
  ),
  page(
    "/aktuelles/events-details/deadline-gewinnspiel",
    "Deadline Gewinnspiel",
    [
      text(
        "<p><strong>23:00</strong></p>" +
          "<p>Nehmt bis heute an unserer Weihnachtsaktion teil, indem ihr</p>" +
          "<ol>" +
          "<li><p>ein Foto von euch und eurem Päckchen/Säckchen vorm Strohhalm macht,</p></li>" +
          "<li><p>das Foto in eurer Story postet und</p></li>" +
          "<li><p>den RCDS Regensburg e.V. (unseren Instagram-Account @rcds.uni.regensburg) darauf verlinkt!</p></li>" +
          "</ol>",
      ),
    ],
    {
      date: "2020-12-22",
      collection: "events",
      backLink: "/aktuelles",
      time: "23:00",
    },
  ),
  page(
    "/aktuelles/events-details/rcds-weihnachtsaktion",
    "RCDS-Weihnachtsaktion",
    [
      text(
        "<p><strong>Bis heute: Anmelden für den Päckchen-Abholservice!</strong></p>" +
          "<p>(Die Abholung findet statt am 18. Dezember. Kontaktlose Abholung im Regensburger Stadtgebiet oder kontaktlose Abgabe an der Sammelstelle an der Uni. Der genaue Ort wird noch bekanntgegeben.)</p>" +
          "<p>Alternativ könnt ihr das Päckchen auch <strong>selbst bis zum 22.12.</strong> zum Strohhalm bringen (Keplerstraße 18, Annahme Montag-Samstag 9-13 Uhr).</p>" +
          '<p>Bitte beachtet die Teilnahmehinweise oben und die Allgemeinen Teilnahmebedingungen, die ihr <a href="/meta/gewinnspiele">hier</a> einsehen könnt!</p>' +
          "<p><strong>Wir freuen uns auf rege Beteiligung!</strong></p>",
      ),
    ],
    { date: "2020-12-16", collection: "events", backLink: "/aktuelles" },
  ),
  page(
    "/aktuelles/events-details/stammtisch-43",
    "Stammtisch",
    [text("<p>Der letzte Stammtisch im Semester wird ein Grillabend!</p>")],
    { date: "2019-07-16", collection: "events", backLink: "/aktuelles" },
  ),
];
