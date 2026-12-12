import { photos, page, text, downloads, list, profiles, form } from "./content";

export const bayern = [
  page("/landesvorstand", "Der Landesvorstand", [
    text(
      "<p>Liebe Freunde des RCDS in Bayern,</p> <p>der RCDS in Bayern ist ein ganz besonderer Landesverband. Nicht zuletzt aufgrund der hohen Dichte der bayerischen Hochschullandschaft ist er einer der größten, der älteste und auch einflussreichste innerhalb des Bundesverbandes. Wir treten für den Erhalt konservativer, liberaler und christlich-sozialer Werte ein und engagieren uns ehrenamtlich für hochschulpolitische Ziele und Verbesserungen des Studiums und der Lehre an Bayerns Hochschulen.</p> <p>Um die Arbeit der RCDS Gruppen auf Landesebene zu koordinieren und die Geschicke des RCDS in Bayern e.V. zu lenken wird einmal im Jahr von der Landesdelegiertenversammlung der Landesvorstand gewählt.</p> <p>Für Fragen und Anregungen steht Euch der gesamte Landesvorstand jederzeit zur Verfügung.</p> <p>Herzliche Grüße</p> <p>Euer Andi Weber<br><em>Landesvorsitzender</em></p>",
    ),
    photos(
      "Der Landesvorstand des RCDS Bayern 2026/27",
      "/bayern/landesvorstand-1.webp",
    ),
    profiles([
      {
        personId: "",
        name: "Andreas Weber",
        image: "/bayern/andreas-weber.webp",
        role: "Landesvorsitzender",
        chapter: "Nürnberg",
        email: "vorsitzender@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Luca Kreger",
        image: "/bayern/luca-kreger.webp",
        role: "Stellvertretender Landesvorsitzender",
        biography: "<p>Fachbereich: Inhalte</p>",
        chapter: "München LMU",
        email: "kreger@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Finn Wirner",
        image: "/bayern/finn-wirner.webp",
        role: "Stellvertretender Landesvorsitzender",
        biography: "<p>Fachbereich: Veranstaltungen und Organisation</p>",
        chapter: "Nürnberg",
        email: "wirner@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/bayern/maximilian-becker.webp",
        role: "Stellvertretender Landesvorsitzender",
        biography: "<p>Fachbereich: Vernetzung und Gruppen</p>",
        chapter: "Passau",
        email: "becker@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Adrian Bär",
        image: "/bayern/adrian-baer.webp",
        role: "Landesschatzmeister",
        chapter: "Bayreuth",
        email: "schatzmeister@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Maja Bergemann",
        image: "/bayern/maja-bergemann.webp",
        role: "Landesschriftführerin, Referentin für Mitglieder- und Frauenförderung",
        chapter: "LMU München",
        email: "bergemann@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Lea Borawski",
        image: "/bayern/lea-borawski.webp",
        role: "Leiterin des Politischen Beirats, Pressesprecherin",
        chapter: "Regensburg",
        email: "borawski@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Benedikt Mahler",
        image: "/bayern/benedikt-mahler.webp",
        role: "Landesgeschäftsführer",
        chapter: "Augsburg",
        email: "lgf@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/bayern/antonia-deutinger.webp",
        role: "Referentin für Social Media",
        chapter: "Passau",
        email: "deutinger@rcds-bayern.de",
      },
    ]),
  ]),
  page("/verband/landesausschuss", "Der Landesausschuss", [
    text(
      "<p>Im Gegensatz zur einmal pro Jahr tagenden Landesdelegiertenversammlung, dem höchsten Gremium des RCDS in Bayern e.V., befasst sich der Landesausschuss mit wichtigen aktuellen Angelegenheiten des RCDS zwischen den LDVs. Während seiner Amtszeit ist der Landesvorstand dem Landesausschuss Rechenschaft schuldig und setzt ihn über politische Leitentscheidungen, Veranstaltungen und Aktionen in Kenntnis.</p> <p>Der Landesausschuss besteht aus allen Mitgliedern des Landesvorstandes sowie aus den Vorsitzenden der Hochschulgruppen.</p> <p>Der Landesausschuss...</p> <ul> <li>sorgt für die Koordination zwischen den Hochschulgruppen und mit dem Landesvorstand,</li> <li>unterstützt den Landesvorstand und erledigt die übertragenen Aufgaben,</li> <li>wählt Mitglieder des Landesvorstandes nach, sofern sie während der Amtszeit ausscheiden und es sich nicht um den Landesvorsitzenden handelt.</li> <li>Der Finanz-Landesausschuss beschießt den Haushalt nach Maßgabe der Finanz- und Kassenordnung.</li> <li>Die Mitglieder des Landesausschusses vertreten auch den Landesvorstand, wenn dieser verhindert oder in Gänze zurückgetreten ist, und zwar in der Rangfolge ihres Dienstalters.</li> </ul> <p>Der Landesausschuss tritt mindestens viermal während der Amtszeit des Landesvorstandes zusammen. In der Regel sind Landesausschüsse (mit Ausnahme des Finanz-LA) verbandsöffentlich und das Antrags- und Stimmrecht wird auf alle anwesenden Mitglieder des RCDS in Bayern e.V. ausgeweitet. Landesausschüsse finden meist zusammen mit anderen RCDS-Veranstaltungen statt, so wird beispielsweise beim Wiesn-LA das Oktoberfest besucht und nach dem Winter-LA findet der legendäre Winterball statt.</p>",
    ),
    photos("Landesausschuss des RCDS Bayern", "/bayern/landesausschuss.webp"),
    text(
      "<p> Mitglieder des Landesausschusses im engeren Sinne sind auf der einen Seite alle Mitglieder des Landesvorstandes... </p>",
      "Mitglieder des Landesausschusses",
    ),
    profiles([
      { personId: "", name: "Andreas Weber", role: "Landesvorstand" },
      { personId: "", name: "Finn Wirner", role: "Landesvorstand" },
      { personId: "", name: "Luca Kreger", role: "Landesvorstand" },
      { personId: "", name: "Maximilian Becker", role: "Landesvorstand" },
      { personId: "", name: "Adrian Bär", role: "Landesvorstand" },
      { personId: "", name: "Maja Bergemann", role: "Landesvorstand" },
      { personId: "", name: "Lea Borawski", role: "Landesvorstand" },
      { personId: "", name: "Benedikt Mahler", role: "Landesvorstand" },
      { personId: "", name: "Antonia Deutinger", role: "Landesvorstand" },
    ]),
    text(
      "<p> ...und außerdem die Vorsitzenden der Hochschulgruppen, in der hier dargestellten Reihenfolge ihres Dienstalters. Sie können sich auch von einem anderen Mitglied ihres Gruppenvorstandes vertreten lassen. </p>",
    ),
    profiles([
      { personId: "", name: "Michael Stöcklein", role: "Augsburg" },
      { personId: "", name: "Noel Boldin", role: "Bayreuth" },
      { personId: "", name: "Ludwig Schröder", role: "Regensburg" },
      { personId: "", name: "Lukas Jall", role: "Erlangen" },
      { personId: "", name: "Niklas Klingel", role: "München HfP" },
      { personId: "", name: "Noah Albert", role: "Eichstätt" },
      { personId: "", name: "Maximilian Becker", role: "Passau" },
      { personId: "", name: "Michael Schwarz", role: "Rosenheim" },
      { personId: "", name: "Maja Bergemann", role: "München LMU" },
      { personId: "", name: "Fabian Kotschenreuther", role: "Würzburg" },
      { personId: "", name: "Alina Bartholme", role: "Nürnberg" },
      { personId: "", name: "Jonas Hörter", role: "München TU" },
      { personId: "", name: "Lea Pralle", role: "Bamberg" },
    ]),
  ]),
  page("/politischer-beirat", "Politischer Beirat", [
    profiles([
      {
        personId: "",
        name: "Lea Borawski",
        role: "Leiterin des Politischen Beirats",
        chapter: "Regensburg",
        email: "borawski@rcds-bayern.de",
      },
      {
        personId: "",
        name: "Peter Braun",
        role: "Politischer Beirat",
        chapter: "Bayreuth",
      },
      {
        personId: "",
        name: "Christoph Horn",
        role: "Politischer Beirat",
        chapter: "Eichstätt",
      },
      {
        personId: "",
        name: "Lukas Jall",
        role: "Politischer Beirat",
        chapter: "Erlangen",
      },
      {
        personId: "",
        name: "Lily Schäuble",
        role: "Politischer Beirat",
        chapter: "München LMU",
      },
      {
        personId: "",
        name: "Sophie Zandt",
        role: "Politischer Beirat",
        chapter: "Regensburg",
      },
      {
        personId: "",
        name: "Jonas Weinhold",
        role: "Politischer Beirat",
        chapter: "Würzburg",
      },
      {
        personId: "",
        name: "Clemens Schlie",
        role: "Politischer Beirat",
        chapter: "Passau",
      },
    ]),
  ]),
  page("/geschichte-des-rcds", "RCDS in Bayern e.V. – Die Anfänge", [
    text(
      "<p>Die Anfänge des RCDS in Bayern sind vielgestaltig. Je nach Quelle ergeben sich unterschiedliche Gründungsdaten. Dies mag auch damit zusammenhängen, dass es zuerst einzelne Studentengruppen an den Hochschulen gab, diese sich erst nach und nach zu übergeordneten Ebenen zusammenschlossen. Sicher ist, dass sich bereits ab 1946 in der amerikanischen Besatzungszone erste christlich-demokratische Studentengruppierungen bildeten, welche sich an der CSU orientierten. Dies galt insbesondere für die Universitäten München, Würzburg, Erlangen und Eichstätt. Die bürgerlichen Studentengruppen waren allerdings in ihrem Wirken durch die amerikanischen Vorbehaltsrechte stark eingeschränkt, die „jede parteiliche Tätigkeit“ an den Hochschulen verboten. Lediglich die linksgerichteten Gruppierungen (KPD-Hochschulgruppe, Kampfgruppe Marx, etc.) durften ohne Tarnnamen operieren.</p>" +
        "<p>Die Tatsache- verbunden mit der Lockerung der amerikanischen Vorbehalte- führte spätestens ab 1949/50 zu einer vergleichsweisen raschen Strukturierung des bürgerlichen Lagers.</p>" +
        "<p>Eine landesweite Koordination der Arbeit der einzelnen Studentengruppen muss es zahlreich und auch recht frühzeitig gegeben haben. So finden sich Quellen für eine erste noch sehr lockere Zusammenarbeit der Gruppen aus München, Erlangen und Würzburg. Das erste Datum für einen festen Zusammenschluss liefert die Festschrift „10 Jahre Christlich-Soziale Studentengruppen in Bayern“, welche im Februar 1959 erschien. Dieser erste Landesverband dürfte 1949 jedoch noch ohne feste Struktur oder Satzung gewesen sein.</p>" +
        "<p>Der wirklich feste Zusammenschluss der bayerischen christlich-sozialen bzw. – demokratischen Gruppen entstand im Wintersemester 1950/51 und führte erstmals den Namen „Ring Christlich-Demokratischer Studenten in Bayern“.</p>",
    ),
    photos(
      "50. Landesdelegiertenversammlung",
      "/bayern/geschichte-des-rcds-1.webp",
    ),
    text(
      '<p>Die Gruppen in München, Erlangen und Würzburg arbeiteten zunächst lose zusammen. Eine Festschrift von 1959 datiert den ersten Zusammenschluss auf 1949. Im Wintersemester 1950/51 gaben sich die bayerischen Gruppen eine feste gemeinsame Struktur. Heute koordinieren sich die eigenständigen Gruppen im <a href="/verband/landesausschuss">Landesausschuss</a>.</p>',
      "Ein gemeinsamer Verband",
    ),
  ]),
  page("/werde-mitglied", "Werde Mitglied!", [
    form("membership", {
      introduction:
        "Dein Online-Aufnahmeantrag wird automatisch an den Verband vor Ort weitergeleitet, in dessen Zuständigkeitsbereich sich Deine Hochschule befindet. Die örtlichen Verbände sind für die Aufnahme neuer Mitglieder verantwortlich und werden sich mit Dir in Verbindung setzen. Es kann erforderlich sein, dass der Antrag anschließend noch einmal auf einem Formular mit Originalunterschrift eingereicht werden muss.",
      showPreviewNote: false,
      noticeHeading: "Datenschutzerklärung",
      notice:
        "Ich bin mit der Erhebung, Speicherung und Nutzung der vorstehenden personenbezogenen Daten sowie der besonderen Daten (§ 3 Abs. 9 BDSG z. B. politische Meinungen) einverstanden. Meine Daten werden nur für die Zwecke der Arbeit erhoben, gespeichert und genutzt. Die E-Mail-Adresse kann für den Versand von Einladungen zu satzungsgemäßen Versammlungen genutzt werden. Der Versand der Einladungen auf elektronischem Wege steht in diesem Fall dem Postweg gleich.\n\n" +
        "Bei den oben genannten Pflichtangaben, die zum Nachweis und der Anerkennung einer Mitgliedschaft erforderlich sind, handelt es sich um besondere Kategorien personenbezogener Daten gemäß Art. 9 Abs. 1 Datenschutz-Grundverordnung (politische Meinung). Diese Pflichtangaben werden gemäß Art. 9 Abs. 2 lit. d) Datenschutz-Grundverordnung auf der Grundlage geeigneter Garantien im Rahmen ihrer rechtmäßigen Tätigkeiten verarbeitet.",
      submitLabel: "Mitgliedsantrag absenden",
    }),
  ]),
  page("/freunde-und-f", "Freunde und Förderer", [
    text(
      "<p>Im Förderverein bleiben ehemalige Mitglieder mit den aktiven Hochschulgruppen in Kontakt. Mit deinem Beitrag unterstützt du die Arbeit des Landesverbands auch nach dem Studium. Der Jahresbeitrag beträgt 25 Euro.</p>",
    ),
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "Vorstand des Fördervereins",
        body: "<p>Liebe Freunde,</p><p>der RCDS war für mich der Einstieg in mein politisches Engagement und wird für mich immer etwas ganz besonderes sein: Mehr als eine reine politische Interessengemeinschaft, sondern ein Verband, der für tief verwurzelte Werte und eine sehr hohe Debattenkultur verfügt. Es ist für mich aus der heutigen Perspektive faszinierend zu beobachten, dass diese DNA des RCDS über die Jahrzehnte unverändert bleibt. Umso mehr wünsche ich mir, dass der Kontakt zwischen Ehemaligen und Aktiven noch weiter gefördert wird. Da der RCDS kein klassischer politischer Karriereverband ist, gehen die Wege seiner Mitglieder nach dem Studium oft auseinander. Dennoch wünschen sich viele, ihre Erlebnisse und die Gemeinschaft im RCDS auch nach der aktiven Zeit weiter leben zu lassen. Dafür will sich der Ehemaligenverein einsetzen!</p><p>Herzlich Euer</p><p>Marcel</p><p><em>Vorsitzender des Fördervereins</em></p>",
        illustration: {
          src: "/bayern/freunde-und-f-1.webp",
          alt: "Marcel, Vorsitzender des Fördervereins",
        },
        justify: true,
      },
    },
    text(
      '<p>Bei Anfragen an den Förderverein könnt Ihr uns gerne eine <a href="mailto:forderverein@rcds-bayern.de">Mail</a> schicken.</p>',
    ),
    form("supporter", {
      heading: "Werde Mitglied im Freunde- und FördererVerein!",
      introduction:
        "Ich will Mitglied im Freunde- und Fördererverein für den Ring Christlich-Demokratischer Studenten in Bayern e.V. werden. Die Satzung des FFK erkenne ich an.",
      contribution:
        "Der Mitgliedsbeitrag beläuft sich auf 25 Euro im Jahr.\n\n" +
        "Im Laufe der nächsten Wochen erhalten Sie entweder per Post oder per E-Mail einen Lastschriftmandat. Ihre Mitgliedschaft wird erst nach Erteilung dieses Mandats vollwertig.",
      mandateDetails:
        "Ich ermächtige den Freunde- und Fördererverein für den Ring Christlich-Demokratischer Studenten (RCDS) in Bayern e.V., Zahlungen von meinem Konto mittels Lastschrift einzuziehen. Zugleich weise ich mein Kreditinstitut an, die vom FFK auf mein Konto gezogenen Lastschriften einzulösen.\n\n" +
        "Hinweis: Ich kann innerhalb von acht Wochen (beginnend mit dem Belastungsdatum) die Erstattung des belasteten Betrages verlangen. Es gelten dabei die mit meinem Kreditinstitut vereinbarten Bedingungen. Der Jahresbeitrag in Höhe von derzeit 25 Euro wird jeweils jährlich, derzeit zum 1. Juli (bzw. dem nächstfolgenden Banktag) abgebucht. Über Änderungen des Mitgliedsbeitrages entscheidet die Mitgliederversammlung. Infos zum Zahlungsempfänger: Freunde- und Fördererverein für den Ring Christlich-Demokratischer Studenten (RCDS) in Bayern e.V., Gläubiger-ID: DE50ZZZ00000222557, Mandatsreferenznummer: wird vom FFK mitgeteilt.",
      showMandateConsent: false,
      noticeHeading: "Datenschutzerklärung",
      notice:
        "Ich bin mit der Erhebung, Speicherung und Nutzung der vorstehenden personenbezogenen Daten sowie der besonderen Daten (§ 3 Abs. 9 BDSG z. B. politische Meinungen) einverstanden. Meine Daten werden nur für die Zwecke der Arbeit erhoben, gespeichert und genutzt. Die E-Mail-Adresse kann für den Versand von Einladungen zu satzungsgemäßen Versammlungen genutzt werden. Der Versand der Einladungen auf elektronischem Wege steht in diesem Fall dem Postweg gleich. Ich stimme hiermit auch der Weitergabe an den RCDS in Bayern e.V. zu.\n\n" +
        "Bei den oben genannten Pflichtangaben, die zum Nachweis und der Anerkennung einer Mitgliedschaft erforderlich sind, handelt es sich um besondere Kategorien personenbezogener Daten gemäß Art. 9 Abs. 1 Datenschutz-Grundverordnung (politische Meinung). Diese Pflichtangaben werden gemäß Art. 9 Abs. 2 lit. d) Datenschutz-Grundverordnung auf der Grundlage geeigneter Garantien im Rahmen ihrer rechtmäßigen Tätigkeiten verarbeitet.",
      submitLabel: "Mitgliedsantrag absenden",
    }),
    text(
      "<p>Das Kuratorium des Fördervereins der RCDS in Bayern e.V. besteht aus fünf Persönlichkeiten aus Politik, Wirtschaft oder Wissenschaft und hat die Aufgabe, dem Landesvorstand des RCDS in Bayern e.V. bei seiner Arbeit beratend zur Seite zu stehen. Es wird von der Mitgliederversammlung der Freunde und Förderer des RCDS in Bayern e.V. auf sechs Jahre gewählt.</p>" +
        "<p>Aktuell gehören dem Kuratorium des Fördervereins an:</p>" +
        "<h3>Joachim Herrmann, MdL</h3><p>Bayerischer Staatsminister des Innern, für Sport und Integration</p><p>Ehemaliger Landesvorsitzender des RCDS in Bayern e.V. (1979-1980)</p>" +
        "<h3>Markus Blume, MdL</h3><p>Bayerischer Staatsminister für Wissenschaft und Kunst</p><p>Ehemaliger Generalsekretär der CSU</p><p>Ehemaliger Landesvorsitzender des RCDS in Bayern e.V. (1999-2001)</p>" +
        "<h3>Dorothee Bär, MdB</h3><p>Bundesministerin für Forschung, Technologie und Raumfahrt</p><p>Staatsministerin und Beauftragte der Bundesregierung für Digitales a.D.</p><p>Ehemalige Landesvorsitzende des RCDS in Bayern e.V. (2001-2003)</p>" +
        "<h3>Prof. Ursula Männle</h3><p>Bayerische Staatsministerin für Bundesangelegenheiten a.D.</p><p>Ehemalige Vorsitzende der Hanns-Seidel-Stiftung</p><p>Ehemalige Landesvorsitzende des RCDS in Bayern e.V. (1966-1967)</p>" +
        "<h3>Oliver Jörg</h3><p>Generalsekretär der Hanns-Seidel-Stiftung a.D.</p><p>Ehemaliges Mitglied des Bayerischen Landtags (2008-2018)</p><p>Ehemaliger Landesvorsitzender des RCDS in Bayern e.V. (1997-1998)</p>",
      "Kuratorium",
    ),
  ]),
  page("/downloader", "Winter-Kongress", [
    downloads([
      [
        "Einladung Winter-Kongress 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_bayern/Bilder_PDFs_Pressemitteilungen/2025-2026/Einladung%20Winter-Kongress%202026.pdf",
      ],
      [
        "Tagungsmappe Winterkongress 2026",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_bayern/Bilder_PDFs_Pressemitteilungen/2025-2026/Tagungsmappe%20Winterkongress%202026.pdf",
      ],
    ]),
  ]),
  page("/presse", "Wir erheben unsere Stimme für Bayerns Studenten!", [
    text(
      "<p>Liebe Freunde des RCDS in Bayern und solche, die es noch werden wollen!</p>" +
        "<p>Das politische Wirken eines Verbandes lebt nicht zuletzt auch von seiner Pressearbeit. Um studentische Interessen öffentlichkeitswirksam vertreten zu können und ambitionierte Ideen in hochschulpolitische Diskussionen einzubringen, bedarf es einer starken Stimme in den Medien.</p>" +
        "<p>Es ist uns ein Anliegen, unseren Mitgliedern und all jenen, die sich für unsere Arbeit interessieren, unsere Standpunkte transparent und greifbar zu machen. Nur wer sich in den öffentlichen Diskurs mit Engagement und konstruktiven Konzepten einbringt, kann zum Fortschritt unseres Bildungssystems beitragen. Wir wollen auch weiterhin viel bewegen und machen uns daher für Eure Interessen in der Öffentlichkeit stark.</p>" +
        '<p>Gerne könnt Ihr uns auch per <a href="mailto:presse@rcds-bayern.de">Mail</a> erreichen.</p>' +
        "<p>Ich hoffe, Interesse für unsere Arbeit geweckt zu haben und wünschen viel Freude beim Lesen!</p>" +
        "<p>Liebe Grüße</p>" +
        "<p><em>Lea</em></p>" +
        "<p><em>Pressesprecherin des RCDS in Bayern e.V.</em></p>",
    ),
    photos("Lea Borawski, Pressesprecherin", "/bayern/lea-borawski.webp"),
    list("press", "Pressemitteilungen", 0, "cards"),
  ]),
  page("/themen", "Unsere Themen", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body: '<p>Auf den Landesdelegiertenversammlungen beschließen die Hochschulgruppen gemeinsame Positionen zur bayerischen Hochschulpolitik. Dabei geht es etwa um die Finanzierung des Studiums, die Qualität der Lehre und die studentische Mitbestimmung.</p><p>Die Beschlussmappen geben einen Überblick über die Anträge und Entscheidungen der einzelnen Versammlungen. Unsere Grundsatzerklärung und die Positionen zu einzelnen Hochschulthemen findet ihr ebenfalls auf dieser Seite.</p><p>Fehlt euch ein Thema? Dann <a href="/kontakt">schreibt uns</a> und erzählt uns, was euch an eurer Hochschule beschäftigt.</p>',
        illustration: {
          src: "/bayern/themen-1.webp",
          alt: "Delegierte stimmen mit blau-weißen Stimmkarten ab",
        },
      },
    },
    downloads(
      [
        [
          "Banzer Grundsatzerklärung für ideologiefreie Hochschulen",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_bayern/Beschl%C3%BCsse/Banzer%20Grunsatzerkl%C3%A4rung%20f%C3%BCr%20ideologiefreie%20Hochschulen.pdf",
          "2022: Banzer Grundsatzerklärung für ideologiefreie Hochschulen",
        ],
      ],
      "Unsere Grundsatzbeschlüsse",
      "columns",
    ),
    list("topics", "Themen", 0, "cards"),
  ]),
  page(
    "/termine/delegationsreise-usa",
    "Delegationsreise in die USA",
    [
      text(
        "<p>Die Reise führt nach New York und Washington, D.C. Eine Voranmeldung garantiert noch keinen Platz.</p>",
      ),
    ],
    {
      collection: "events",
      date: "2027-04-04",
      endDate: "2027-04-11",
      location: "New York und Washington, D.C.",
      registration: "/termine",
      backLink: "/termine",
    },
  ),
  page(
    "/termine/foerderverein",
    "Mitgliederversammlung des Fördervereins",
    [
      text(
        "<p>Die Versammlung findet in der CSU-Landesleitung in der Mies-van-der-Rohe-Straße 1 in München statt.</p>",
      ),
    ],
    {
      collection: "events",
      date: "2026-11-07",
      time: "18:00",
      location: "CSU-Landesleitung, Mies-van-der-Rohe-Straße 1, 80807 München",
      backLink: "/termine",
    },
  ),
  page("/termine", "Anmeldung für Termine", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body: '<p>Der RCDS in Bayern e.V. hat eine Vielzahl an Veranstaltungen aufzubieten. Zu den Höhepunkten, die jedes Jahr mit dabei sind und auf denen es neben der wichtigen inhaltlichen Arbeit außerdem ein famoses Rahmenprogramm gibt, gehören u.a. die Landesausschüsse (z.B. Wiesn-LA in München, Winterball-LA in Passau, etc.), die Gruppenvorsitzendenkonferenz (GVK), die Landesdelegiertenversammlung (LDV) und die Südkonferenz. Aber auch darüber hinaus gibt es bei uns genügend interessante Termine, zu denen Ihr vorbeischauen könnt!</p><p>Die einzelnen <a href="/hochschulgruppen">Hochschulgruppen</a> informieren Euch zudem über ihre Kanäle über weitere Veranstaltungen, die an den jeweiligen Hochschulen ausgerichtet werden.</p>',
        illustration: {
          src: "/bayern/termine-1.webp",
          alt: "Gruppenfotos von Veranstaltungen des RCDS in Bayern und Tanz beim Winterball",
        },
      },
    },
    form("event", {
      event: "/termine/delegationsreise-usa",
      heading: "Voranmeldung Delegationsreise USA",
      showEventDetails: true,
      banner: {
        src: "/bayern/termine-2.webp",
        alt: "Delegationsreise USA – Washington, D.C. & New York",
      },
      introduction:
        "Bei dieser Anmeldung handelt es sich zunächst um eine Voranmeldung. Eine verbindliche Platzzusage kann daher nicht für jede Person garantiert werden.",
      questions: [
        {
          label: "Straße und Hausnummer",
          options: "",
          type: "text",
          required: true,
        },
        {
          label: "Postleitzahl und Ort",
          options: "",
          type: "text",
          required: true,
        },
        {
          label: "Staatsangehörigkeit",
          options: "",
          type: "text",
          required: true,
        },
        {
          label: "Hochschulgruppe",
          options:
            "Augsburg\nBamberg\nBayreuth\nEichstätt\nErlangen\nHfP München\nLMU München\nTU München\nNürnberg\nPassau\nRegensburg\nWürzburg\nRosenheim",
          type: "select",
          required: true,
        },
        {
          label: "Status",
          options:
            "Landesvorstand\nGruppenvorsitzender\nPolitischer Beirat\nRCDS-Mitglied\nStipendiat",
          type: "select",
          required: true,
        },
        {
          label: "Stipendium",
          options: "HSS\nKAS\nAndere Stiftung\nKeines",
          type: "select",
          required: true,
        },
        {
          label: "Kontakte in den USA",
          options: "",
          type: "textarea",
          required: false,
        },
        {
          label: "Welche Orte und Einrichtungen möchtest du besuchen?",
          options: "",
          type: "textarea",
          required: false,
        },
      ],
    }),
    form("event", {
      event: "/termine/foerderverein",
      heading: "Versammlung des Fördervereins",
      showEventDetails: true,
      questions: [
        {
          label: "Status",
          options:
            "FFK-Mitglied\nEhemaliges RCDS-Mitglied\nLandesvorstand\nRCDS-Mitglied\nGast",
          type: "select",
          required: true,
        },
        {
          label: "Bitte sendet mir Informationen zur Fördermitgliedschaft.",
          options: "",
          type: "checkbox",
          required: false,
        },
      ],
    }),
    list("events", "Alle Termine"),
    text('<p><a href="/downloader">Unterlagen zum Winter-Kongress</a></p>'),
  ]),
  page(
    "/presse-details/wer-den-campus-zum-tatort-macht-hat-an-der-hochschule-nichts-verloren-rcds-bayern-begruesst-die-geplante-bayhig-novelle-zur-erleichterten-exmatrikulation",
    "Wer den Campus zum Tatort macht, hat an der Hochschule nichts verloren: RCDS Bayern begrüßt die geplante BayHIG-Novelle zur erleichterten Exmatrikulation",
    [
      text(
        "<p>Der Landesverband begrüßt die geplante Änderung des bayerischen Hochschulrechts. Bei Straftaten auf dem Campus soll den Hochschulen die Exmatrikulation erleichtert werden.</p>",
      ),
      downloads([
        [
          "PM BayHiG",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_bayern/Bilder_PDFs_Pressemitteilungen/2025-2026/PM%20BayHiG.pdf",
        ],
      ]),
    ],
    { collection: "press", backLink: "/presse", date: "2026-06-27" },
  ),
  page(
    "/presse-details/bafoeg-reform-jetzt-umsetzen-rcds-bayern-fordert-einhaltung-des-koalitionsvertrags-und-investitionen-in-die-fachkraefte-von-morgen",
    "BAföG-Reform jetzt umsetzen: RCDS Bayern fordert Einhaltung des Koalitionsvertrags und Investitionen in die Fachkräfte von morgen",
    [
      text(
        "<p>Der Landesverband fordert die Bundesregierung auf, die im Koalitionsvertrag vereinbarte Reform der Ausbildungsförderung umzusetzen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-06-19" },
  ),
  page(
    "/presse-details/spahns-nein-zur-bafoeg-erhoehung-ist-ein-schlag-ins-gesicht-aller-studenten",
    "Spahns Nein zur BAföG-Erhöhung ist ein Schlag ins Gesicht aller Studenten",
    [
      text(
        "<p>Die Ablehnung einer BAföG-Erhöhung durch Jens Spahn stößt beim RCDS Bayern auf Kritik.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-05-23" },
  ),
  page(
    "/presse-details/rcds-bayern-fuer-teilintegrierten-ll-b-gegen-abschlusshaeufung-und-qualitative-ent-wertung-im-bayhig",
    "RCDS Bayern für teilintegrierten LL. B.: Gegen Abschlusshäufung und qualitative Entwertung im BayHIG",
    [
      text(
        "<p>Für das Jurastudium schlägt der Verband einen teilweise integrierten Bachelor vor. Mehrere Abschlüsse für dieselbe Leistung sieht er kritisch.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-04-19" },
  ),
  page(
    "/presse-details/rcds-bayern-kritisiert-geplante-gebuehren-fuer-den-verbesserungsversuch-im-ersten-und-zweiten-juristischen-staatsexamen-als-unverhaeltnismaessig",
    "RCDS Bayern kritisiert geplante Gebühren für den Verbesserungsversuch im Ersten und Zweiten Juristischen Staatsexamen als unverhältnismäßig",
    [
      text(
        "<p>Die geplante Gebühr für einen weiteren Versuch zur Notenverbesserung in den juristischen Staatsprüfungen belastet aus Sicht des RCDS die Prüflinge.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-04-16" },
  ),
  page(
    "/presse-details/kritik-an-geplanter-senkung-der-psychotherapeutenverguetung-negative-folgen-fuer-versorgung-und-akademischen-nachwuchs",
    "Kritik an geplanter Senkung der Psychotherapeutenvergütung: Negative Folgen für Versorgung und akademischen Nachwuchs",
    [
      text(
        "<p>Der Verband warnt vor Folgen einer geringeren Vergütung für die psychotherapeutische Versorgung und die Ausbildung.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-03-22" },
  ),
  page(
    "/presse-details/bayern-als-gruenderstandort-start-up-finanzierung-sendet-starkes-signal",
    "Bayern als Gründerstandort: Start-up-Finanzierung sendet starkes Signal",
    [
      text(
        "<p>Der RCDS begrüßt die Finanzierung von Start-ups im Freistaat als Unterstützung für Gründungen aus den Hochschulen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-02-09" },
  ),
  page(
    "/presse-details/extremismus-an-hochschulen-entschieden-entgegentreten-verfassungsschutz-ernst-nehmen",
    "Extremismus an Hochschulen entschieden entgegentreten: Verfassungsschutz ernst nehmen",
    [
      text(
        "<p>Der Verband fordert die Hochschulen auf, Erkenntnisse des Verfassungsschutzes über extremistische Gruppen zu berücksichtigen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2026-02-04" },
  ),
  page(
    "/presse-details/der-rcds-in-bayern-e-v-begruesst-hohe-investitionsquote-im-neuen-bayerischen-haushalt",
    "Der RCDS in Bayern e.V. begrüßt hohe Investitionsquote im neuen bayerischen Haushalt",
    [
      text(
        "<p>Der Landesverband begrüßt den Anteil der Investitionen am neuen Haushalt des Freistaats.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2025-12-21" },
  ),
  page(
    "/presse-details/stellungnahme-des-rcds-in-bayern-e-v-zum-abgesagten-vortrag-von-sebastian-ostritsch",
    "Stellungnahme des RCDS in Bayern e.V. zum abgesagten Vortrag von Sebastian Ostritsch",
    [
      text(
        "<p>Nach der Absage eines Vortrags von Sebastian Ostritsch wirbt der RCDS für eine offene wissenschaftliche Debatte.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2025-11-27" },
  ),
  page(
    "/presse-details/start-der-kampagne-gegen-antisemitismus-an-hochschulen",
    "Start der Kampagne gegen Antisemitismus an Hochschulen",
    [
      text(
        "<p>Der RCDS startet eine Kampagne gegen Antisemitismus an den Hochschulen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2025-11-12" },
  ),
  page(
    "/presse-details/7_Oktober",
    "RCDS Bayern gedenkt der Opfer des Hamas-Terrors vom 7. Oktober und stellt sich entschieden gegen Antisemitismus an bayerischen Hochschulen",
    [
      text(
        "<p>Zum Jahrestag des Angriffs vom 7. Oktober erinnert der Landesverband an die Opfer des Hamas-Terrors.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2025-10-07" },
  ),
  page(
    "/presse-details/ereignisse-in-wuerzburg-rcds-in-bayern-sieht-die-freiheit-der-lehre-in-gefahr",
    "Ereignisse in Würzburg: RCDS in Bayern sieht die Freiheit der Lehre in Gefahr",
    [
      text(
        "<p>Der Landesverband sieht die Freiheit der Lehre durch die Vorfälle in Würzburg gefährdet.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2025-03-28" },
  ),
  page(
    "/presse-details/rcds-bayern-fordert-entschlossenes-vorgehen-gegen-extremismus-an-hochschulen",
    "RCDS Bayern fordert entschlossenes Vorgehen gegen Extremismus an Hochschulen",
    [
      text(
        "<p>Am Jahrestag des 7. Oktober fordert der RCDS die Hochschulen auf, gegen Extremismus vorzugehen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-10-07" },
  ),
  page(
    "/presse-details/forderung-erfuellt-bayerischer-landtag-verabschiedet-gesetz-zur-foerderung-der-bundeswehr-in-bayern",
    "Forderung erfüllt: Bayerischer Landtag verabschiedet Gesetz zur Förderung der Bundeswehr in Bayern",
    [
      text(
        "<p>Der Landtag hat das Gesetz zur Förderung der Bundeswehr in Bayern beschlossen. Der Verband sieht damit eine seiner Forderungen umgesetzt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-07-18" },
  ),
  page(
    "/presse-details/rcds-begruesst-vorstoss-der-csu-landtagsfraktion-zur-bafoeg-anpassung",
    "RCDS begrüßt Vorstoß der CSU-Landtagsfraktion zur BAföG-Anpassung",
    [
      text(
        "<p>Der Vorschlag der CSU-Fraktion zur Anpassung der Ausbildungsförderung findet die Unterstützung des RCDS.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-04-26" },
  ),
  page(
    "/presse-details/quo-vadis-deutsche-wissenschaft-ampel-einigung-zerstoert-den-wissenschaftsstandort-deutschland",
    "Quo vadis deutsche Wissenschaft? – Ampel-Einigung zerstört den Wissenschaftsstandort Deutschland",
    [
      text(
        "<p>Der RCDS kritisiert die Einigung der Bundesregierung zur Reform der Befristungsregeln für wissenschaftliches Personal.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-03-12" },
  ),
  page(
    "/presse-details/gegenposition-zur-meldung-es-gibt-keine-gender-probleme-an-hochschulen",
    'Gegenposition zur Meldung „Es gibt keine Gender-Probleme an Hochschulen"',
    [
      text(
        "<p>In der Diskussion um geschlechtergerechte Sprache an Hochschulen widerspricht der Verband der Einschätzung, es gebe keine Probleme.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-02-28" },
  ),
  page(
    "/presse-details/rcdswirkt-investitionen-der-staatsregierung-in-studentisches-wohnen-in-doppelhaushalt-aufgenommen",
    "#RCDSwirkt – Investitionen der Staatsregierung in studentisches Wohnen in Doppelhaushalt aufgenommen",
    [
      text(
        "<p>Der Landesverband begrüßt zusätzliche Mittel für Wohnraum für Studierende im bayerischen Doppelhaushalt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-02-06" },
  ),
  page(
    "/presse-details/rcdswirkt-staatsregierung-nimmt-impulse-des-rcds-in-gesetz-zur-foerderung-der-bundeswehr-in-bayern-auf",
    "#RCDSwirkt – Staatsregierung nimmt Impulse des RCDS in „Gesetz zur Förderung der Bundeswehr in Bayern“ auf",
    [
      text(
        "<p>Im Gesetzentwurf der Staatsregierung zur Förderung der Bundeswehr sieht der Verband eigene Vorschläge aufgegriffen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-01-29" },
  ),
  page(
    "/presse-details/rcdswirkt-landtagsfraktion-der-csu-verabschiedet-weitreichende-resolution-zum-gesundheitswesen-156",
    "#RCDSwirkt – Landtagsfraktion der CSU verabschiedet weitreichende Resolution zum Gesundheitswesen",
    [
      text(
        "<p>Der Verband begrüßt die Resolution der CSU-Fraktion zum Gesundheitswesen und die darin enthaltenen Vorschläge für das Medizinstudium.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2024-01-18" },
  ),
  page(
    "/presse-details/studentische-themen-finden-gehoer-im-neuen-koalitionsvertrag-der-csu-und-freien-waehler",
    "Studentische Themen finden Gehör im neuen Koalitionsvertrag der CSU und Freien Wähler!",
    [
      text(
        "<p>Im Koalitionsvertrag von CSU und Freien Wählern sieht der RCDS Anliegen der Studierenden berücksichtigt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-11-01" },
  ),
  page(
    "/presse-details/nach-bayern-wahl-studentische-themen-in-den-koalitionsvertrag",
    "Nach Bayern-Wahl: Studentische Themen in den Koalitionsvertrag!",
    [
      text(
        "<p>Nach der Landtagswahl fordert der Landesverband, studentische Anliegen in die Koalitionsverhandlungen aufzunehmen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-10-18" },
  ),
  page(
    "/presse-details/anhebung-des-zinssatzes-fuer-den-kfw-studienkredit-auf-ueber-9-stuerzt-studenten-noch-mehr-in-die-armutsfalle",
    "Anhebung des Zinssatzes für den KfW-Studienkredit auf über 9 % stürzt Studenten noch mehr in die Armutsfalle",
    [
      text(
        "<p>Beim KfW-Studienkredit steigt der Zinssatz über neun Prozent. Der Verband warnt vor einer zusätzlichen Belastung der Kreditnehmer.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-10-03" },
  ),
  page(
    "/presse-details/rcds-begruesst-zielvereinbarungen-mit-den-bayerischen-universitaeten",
    'RCDS begrüßt Zielvereinbarungen mit den bayerischen Universitäten – aber: „Nicht jeder wissenschaftliche Output lässt sich in Euros messen."',
    [
      text(
        "<p>Der Verband begrüßt die Zielvereinbarungen zwischen dem Freistaat und den Universitäten.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-09-22" },
  ),
  page(
    "/presse-details/konstituierung-des-landesstudierendenrates-rcds-in-bayern-e-v-bleibt-kritisch",
    "Konstituierung des Landesstudierendenrates – RCDS in Bayern e.V. bleibt kritisch",
    [
      text(
        "<p>Zur ersten Sitzung des Landesstudierendenrats äußert der RCDS weiterhin Vorbehalte gegenüber dem Gremium.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-07-24" },
  ),
  page(
    "/presse-details/die-einzig-richtige-entscheidung-alle-acht-pruefungsstandorte-der-zweiten-juristischen-staatspruefung-in-bayern-bleiben-erhalten",
    "„Die einzig richtige Entscheidung“: Alle acht Prüfungsstandorte der Zweiten Juristischen Staatsprüfung in Bayern bleiben erhalten!",
    [
      text(
        "<p>Alle acht Prüfungsorte für das zweite juristische Staatsexamen bleiben erhalten. Der Landesverband begrüßt die Entscheidung.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-07-12" },
  ),
  page(
    "/presse-details/vorgelegte-eckpunkte-zum-wissenschaftszeitvertragsgesetz-sind-kontraproduk",
    "Vorgelegte Eckpunkte zum Wissenschaftszeitvertragsgesetz sind kontraprodukiv",
    [
      text(
        "<p>Der Verband kritisiert die vorgelegten Eckpunkte für die Reform der Zeitverträge in der Wissenschaft.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-03-21" },
  ),
  page(
    "/presse-details/staerkung-der-praxisnaehe-im-lehramtsstudium",
    "Stärkung der Praxisnähe im Lehramtsstudium",
    [
      text(
        "<p>Der Landesverband setzt sich für mehr praktische Erfahrung während der Ausbildung von Lehrkräften ein.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-01-20" },
  ),
  page(
    "/presse-details/endlich-echte-entlastung-fuer-studenten-durch-29-ticket",
    "Endlich echte Entlastung für Studenten durch 29 €-Ticket",
    [
      text(
        "<p>Mit dem 29-Euro-Ticket sinken die Mobilitätskosten vieler Studierender. Der Verband begrüßt die Entlastung.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2023-01-18" },
  ),
  page(
    "/presse-details/rcds-bayern-fuer-starke-pflege-und-familienfreundliche-wissenschaft",
    "RCDS Bayern für starke Pflege und familienfreundliche Wissenschaft",
    [
      text(
        "<p>Der Landesverband setzt sich für eine Stärkung der Pflege und bessere Bedingungen für Familien in der Wissenschaft ein.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-10-25" },
  ),
  page(
    "/presse-details/keine-schliessung-der-hochschulen-in-bayern",
    "Keine Schließung der Hochschulen in Bayern!",
    [
      text(
        "<p>Die bayerischen Hochschulen sollen nach Auffassung des RCDS geöffnet bleiben.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-09-22" },
  ),
  page(
    "/presse-details/hochschulinnovationsgesetz-richtige-weichenstellung-aber-ziel-noch-nicht-final-erreicht",
    "Hochschulinnovationsgesetz – richtige Weichenstellung, aber Ziel noch nicht final erreicht",
    [
      text(
        "<p>Der Landesverband unterstützt die Richtung der Hochschulreform in Bayern und sieht weiteren Änderungsbedarf.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-07-21" },
  ),
  page(
    "/presse-details/keine-diskussion-erwuenscht-kritik-an-der-hochschulleitung-der-th-nuernberg",
    "Keine Diskussion erwünscht - Kritik an der Hochschulleitung der TH Nürnberg",
    [
      text(
        "<p>Der RCDS kritisiert den Umgang der Leitung der Technischen Hochschule Nürnberg mit Studierenden und Mitarbeitern.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-06-23" },
  ),
  page(
    "/presse-details/landesvorstand-im-amt-bestaetigt-votum-fuer-eingeschlagenen-weg",
    'Landesvorstand im Amt bestätigt - "Votum für eingeschlagenen Weg"',
    [
      text(
        "<p>Die Delegierten haben den amtierenden Landesvorstand wiedergewählt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-06-16" },
  ),
  page(
    "/presse-details/bundesregierung-laesst-studenten-ohne-bafoeg-im-regen-stehen",
    "Bundesregierung lässt Studenten ohne BAföG im Regen stehen",
    [
      text(
        "<p>Der RCDS kritisiert, dass Studierende ohne BAföG bei den Entlastungen des Bundes zu wenig berücksichtigt werden.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-03-24" },
  ),
  page(
    "/presse-details/rcds-kritisiert-chaos-bei-nachpruefungen",
    "RCDS kritisiert Chaos bei Nachprüfungen",
    [
      text(
        "<p>Der Landesverband bemängelt die Organisation der Nachprüfungen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-02-16" },
  ),
  page(
    "/presse-details/pruefungsphase-in-bayern-eingelaeuetet",
    "Prüfungsphase in Bayern eingeläutet",
    [
      text(
        "<p>An den bayerischen Hochschulen hat die Prüfungszeit begonnen. Die Gruppe nimmt Rückmeldungen zu den Prüfungsbedingungen entgegen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2022-02-09" },
  ),
  page(
    "/presse-details/rcds-forderung-nach-3g-fuer-praxisveranstaltungen-umgesetzt",
    "RCDS-Forderung nach 3G für Praxisveranstaltungen umgesetzt",
    [
      text(
        "<p>Für praktische Lehrveranstaltungen gilt die vom RCDS geforderte 3G-Regel.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2021-12-10" },
  ),
  page(
    "/presse-details/rcds-fordert-weiteres-corona-freisemester-fuer-alle-bayerischen-studenten",
    "RCDS fordert: Weiteres Corona-Freisemester für alle bayerischen Studenten",
    [
      text(
        "<p>Der Verband beantragt ein weiteres Freisemester wegen der pandemiebedingten Einschränkungen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2021-11-20" },
  ),
  page(
    "/presse-details/rcds-fuer-3g-plus-und-ausbau-der-digitalen-lehre",
    "RCDS für 3G-Plus und Ausbau der digitalen Lehre",
    [
      text(
        "<p>Neben der 3G-Plus-Regel befürwortet der RCDS den Ausbau digitaler Lehrangebote.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2021-11-13" },
  ),
  page(
    "/presse-details/rcds-fordert-konsequenzen-fuer-die-unerhoerten-eingriffe-in-die-wissenschaftsfreiheit",
    "RCDS fordert Konsequenzen für die unerhörten Eingriffe in die Wissenschaftsfreiheit",
    [
      text(
        "<p>Der RCDS wendet sich gegen die Einflussnahme der Volksrepublik China auf die Wissenschaftsfreiheit.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2021-10-27" },
  ),
  page(
    "/presse-details/studenten-fordern-online-pruefungen-in-der-corona-pandemie",
    "Studenten fordern: Online-Prüfungen in der Corona-Pandemie",
    [
      text(
        "<p>Der Verband fordert während der Pandemie die Möglichkeit, Prüfungen online abzulegen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2021-02-07" },
  ),
  page(
    "/presse-details/studenten-fordern-planungssicherheit",
    "Studenten fordern Planungssicherheit",
    [
      text(
        "<p>Angesichts der Pandemie fordert der RCDS frühzeitige Informationen zur Planung von Prüfungen und Studium.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2021-01-26" },
  ),
  page(
    "/presse-details/innovationstransfer-fuer-wissenschaft-und-wirtschaft-bayerns-weg-in-die-zukunft",
    "Innovationstransfer für Wissenschaft und Wirtschaft - Bayerns Weg in die Zukunft",
    [
      text(
        "<p>Der Verband möchte den Austausch von Forschungsergebnissen zwischen Hochschulen und Unternehmen in Bayern stärken.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2020-09-14" },
  ),
  page(
    "/presse-details/rcds-landesvorstand-stellt-inhaltliche-weichen-hochschullehre-und-studium-muessen-zukunftsfaehiger-werden",
    "RCDS-Landesvorstand stellt inhaltliche Weichen: „Hochschullehre und Studium müssen zukunftsfähiger werden!“",
    [
      text(
        "<p>Bei seiner ersten Klausurtagung hat der neu gewählte Landesvorstand die Schwerpunkte für Lehre und Studium festgelegt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2020-09-03" },
  ),
  page(
    "/presse-details/neue-rcds-landeschefin-anna-maria-auerhahn-an-der-spitze-des-rcds-in-bayern-e-v",
    "Neue RCDS-Landeschefin: Anna-Maria Auerhahn an der Spitze des RCDS in Bayern e.V.",
    [
      text(
        "<p>Anna-Maria Auerhahn übernimmt den Vorsitz des bayerischen Landesverbands.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2020-06-27" },
  ),
  page(
    "/presse-details/Zweite_Amtszeit",
    "Zweite Amtszeit: RCDS-Landesvorsitzender Felix Brandstätter im Amt bestätigt",
    [
      text(
        "<p>In Kloster Banz wurde Felix Brandstätter für eine zweite Amtszeit als Landesvorsitzender gewählt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2019-06-14" },
  ),
  page(
    "/presse-details/Europakampagne",
    "#GenerationEuropa: Der RCDS in Bayern e.V. startet seine Europakampagne",
    [
      text(
        "<p>Der Landesverband startet unter dem Namen Generation Europa seine Kampagne zur Europawahl.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2019-05-26" },
  ),
  page(
    "/presse-details/der-rcds-in-bayern-e-v-begruesst-deutschland-praktikum",
    "Der RCDS in Bayern e.V. begrüßt „Deutschland-Praktikum“",
    [text("<p>Der RCDS spricht sich für das Deutschland-Praktikum aus.</p>")],
    { collection: "press", backLink: "/presse", date: "2019-05-07" },
  ),
  page(
    "/presse-details/Auswirkungen_des_Brexit",
    "Auswirkungen des 'Brexit' auf das Führen von akademischen Titeln",
    [
      text(
        "<p>Der Landesverband befasst sich mit der Anerkennung britischer Hochschultitel nach dem EU-Austritt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/wissenschaftsminister-sibler-will-mehr-mitspracherechte-fuer-studenten",
    "Wissenschaftsminister Sibler will mehr Mitspracherechte für Studenten",
    [
      text(
        "<p>Wissenschaftsminister Bernd Sibler kündigt mehr Beteiligungsmöglichkeiten für Studierende an.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/wirfuereuchampt",
    "Debatte zum Eintritt in die studentische Krankenversicherung",
    [
      text(
        "<p>Der RCDS greift die Frage auf, wann Studierende von der Familienversicherung in die studentische Krankenversicherung wechseln müssen.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/leisten-von-wehr-und-zivildienst-soll-den-zugang-in-diverse-studiengaenge-erleichtern",
    "#WirFürEuchamPT",
    [
      text(
        "<p>Der RCDS setzt sich für einen leichteren Zugang zu zulassungsbeschränkten Studiengängen nach geleistetem Dienst ein.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/beschluesse-des-rcds-in-bayern-werden-auf-parteitag-diskutiert",
    "Beschlüsse des RCDS in Bayern werden auf Parteitag diskutiert",
    [
      text(
        "<p>Gemeinsam mit dem Arbeitskreis Hochschule und Kunst bringt der RCDS drei Anträge zur Beratung auf dem Parteitag ein.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/bayernkoalition-greift-wesentliche-forderungen-des-rcds-in-bayern-e-v-auf",
    '"Bayernkoalition" greift wesentliche Forderungen des RCDS in Bayern e.V. auf',
    [
      text(
        "<p>Die Koalitionsvereinbarung in Bayern enthält mehrere Vorschläge aus der studentischen Hochschulpolitik.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/rcds-in-bayern-e-v-und-rcds-an-der-lmu-kritisieren-extremistisches-vorgehen-des-antifaschismusreferats-der-stuve-muenchen",
    "RCDS in Bayern e.V. und RCDS an der LMU kritisieren extremistisches Vorgehen des „Antifaschismusreferats“ der StuVe München",
    [
      text(
        "<p>Die Hochschulgruppe an der LMU und der Landesverband kritisieren das Vorgehen des Antifaschismusreferats der Münchner Studierendenvertretung.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/rcds-fordert-csu-gefuehrtes-wissenschaftsministerium",
    "RCDS fordert CSU-geführtes Wissenschaftsministerium",
    [
      text(
        "<p>Der Verband fordert bei den Koalitionsverhandlungen ein von der CSU geführtes Ministerium für Wissenschaft.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/bayerische-landtagswahlen-2018-gerade-in-den-universitaets-und-grossstaedten-verliert-die-csu",
    "Bayerische Landtagswahlen 2018 - Gerade in den Universitäts- und Großstädten verliert die CSU",
    [
      text(
        "<p>Der Landesverband ordnet das Ergebnis der Landtagswahl 2018 in den Hochschulstädten ein.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/der-rcds-in-bayern-e-v-zeigt-klare-kante-gegen-antisemitismus-auf-dem-wiesn-landesausschuss",
    "Der RCDS in Bayern e.V. zeigt klare Kante gegen Antisemitismus auf dem Wiesn‐Landesausschuss",
    [
      text(
        "<p>Beim Landesausschuss am 2. Oktober diskutierten die Hochschulgruppen in München Anträge gegen Antisemitismus.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/wir-haben-eine-neue-webseite",
    "Wir haben eine neue Webseite!",
    [
      text(
        "<p>Der Landesverband stellte seinen überarbeiteten Internetauftritt vor.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/1-neuer-rcds-landeschef-felix-brandstaetter-an-der-spitze-des-rcds-in-bayern-e-v",
    "Neuer RCDS-Landeschef: Felix Brandstätter an der Spitze des RCDS in Bayern e.V.",
    [
      text(
        "<p>Felix Brandstätter wurde zum Landesvorsitzenden des RCDS in Bayern gewählt.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/groko",
    "GroKo: RCDS in Bayern begrüßt Einigung, sieht dennoch den Bildungsföderalismus gefährdet",
    [
      text(
        "<p>Der RCDS begrüßt die Einigung über die Große Koalition und verweist auf die Verantwortung der Länder für Bildung.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse" },
  ),
  page(
    "/presse-details/bildungsfoederalismus",
    "Klar ist - Der Bildungsföderalismus muss erhalten bleiben",
    [
      text(
        "<p>Der Verband tritt für die Zuständigkeit der Länder in Bildungsfragen ein.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2018-01-12" },
  ),
  page(
    "/presse-details/nc-medizin",
    "NC-Urteil: Die Qualität der Mediziner-Ausbildung muss bewahrt werden",
    [
      text(
        "<p>Nach dem Urteil des Bundesverfassungsgerichts zur Vergabe von Medizinstudienplätzen fordert der RCDS, die Qualität der Ausbildung bei der Reform zu sichern.</p>",
      ),
    ],
    { collection: "press", backLink: "/presse", date: "2018-01-09" },
  ),
  page(
    "/themen-details/beschlussmappe-der-78-ldv-2025",
    "Beschlussmappe der 78. LDV 2025",
    [
      downloads([
        [
          "Beschlussmappe LDV 2025",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_bayern/Beschl%C3%BCsse/Beschlussmappe%20LDV%202025.pdf",
        ],
      ]),
    ],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Die Delegierten berieten über studentisches Mietrecht, die Psychotherapieausbildung, Bibliotheksetats und Nachteilsausgleiche für chronisch kranke Studierende.",
      highlights: [
        { label: "Studentisches Mietrecht" },
        { label: "Ausbildung in der Psychotherapie" },
        { label: "Finanzierung von Hochschulbibliotheken" },
        { label: "Nachteilsausgleiche für chronisch kranke Studierende" },
      ],
    },
  ),
  page(
    "/themen-details/beschlussmappe-der-77-ldv-2024",
    "Beschlussmappe der 77. LDV 2024",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Die digitale Lehre war Schwerpunkt des Leitantrags. Weitere Beschlüsse betreffen akademische Abschlüsse.",
      highlights: [
        { label: "Digitale Lehre als Schwerpunkt des Leitantrags" },
        { label: "Akademische Abschlüsse" },
      ],
    },
  ),
  page(
    "/themen-details/beschlussmappe-der-76-ldv-2023",
    "Beschlussmappe der 76. LDV 2023",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Die Versammlung befasste sich mit der Fernleihe, der Qualifikation von Studierenden und einem teilweise integrierten juristischen Bachelor.",
      highlights: [
        { label: "Fernleihe" },
        { label: "Qualifikation von Studierenden" },
        { label: "Teilweise integrierter juristischer Bachelor" },
      ],
    },
  ),
  page(
    "/themen-details/beschlussmappe-der-75-ldv-2022",
    "Beschlussmappe der 75. LDV 2022",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Neben der Banzer Erklärung standen die Absetzbarkeit von Studienmitteln, duale Studiengänge und Präsenzveranstaltungen auf der Tagesordnung.",
      highlights: [
        { label: "Banzer Grundsatzerklärung" },
        { label: "Absetzbarkeit von Studienmitteln" },
        { label: "Duale Studiengänge" },
        { label: "Präsenzveranstaltungen" },
      ],
    },
  ),
  page(
    "/themen-details/beschlussmappe-der-74-ldv-2021",
    "Beschlussmappe der 74. LDV 2021",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Zu den Themen gehörten studentische Beteiligung, die juristische Ausbildung und der Transfer von Forschungsergebnissen.",
      highlights: [
        { label: "Studentische Beteiligung" },
        { label: "Juristische Ausbildung" },
        { label: "Transfer von Forschungsergebnissen" },
      ],
    },
  ),
  page(
    "/themen-details/beschlussmappe-der-74-ldv-2021-kopie",
    "Beschlussmappe der 73. LDV 2020",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Die Gruppen diskutierten unter anderem Abschlussprämien und die Möglichkeit, Hochschulwahlen online abzuhalten.",
      highlights: [
        { label: "Abschlussprämien" },
        { label: "Online-Hochschulwahlen" },
      ],
    },
  ),
  page(
    "/themen-details/beschlussmappe-der-72-ldv-2019",
    "Beschlussmappe der 72. LDV 2019",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Die Beschlüsse behandeln die Lehramtsprüfung, juristische Praktika und Urlaubssemester für Unternehmensgründungen.",
      highlights: [
        { label: "Lehramtsprüfung" },
        { label: "Juristische Praktika" },
        { label: "Urlaubssemester für Unternehmensgründungen" },
      ],
    },
  ),
  page(
    "/themen-details/ausbau-und-vermehrte-foerderung-der-psychosozialen-beratungsstellen-an-deutschen-universitaeten-ehem-h05-ldv-2017",
    "Ausbau und vermehrte Förderung der psychosozialen Beratungsstellen an deutschen Universitäten (ehem. H05 LDV 2017)",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Universitäten sollen mehr psychosoziale Beratung anbieten und dafür zusätzliche Mittel erhalten.",
    },
  ),
  page(
    "/themen-details/entzug-der-akkreditierung-fuer-extremistische-hochschulgruppen",
    "Entzug der Akkreditierung für extremistische Hochschulgruppen",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Der Verband fordert Konsequenzen für die Anerkennung von Gruppen, die der Verfassungsschutz als extremistisch führt.",
    },
  ),
  page(
    "/themen-details/erleichterter-zugang-zu-zulassungsbeschraenkten-studiengaengen-durch-wehr-und-zivildienst",
    "Erleichterter Zugang zu zulassungsbeschränkten Studiengängen durch Wehr- und Zivildienst",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Der RCDS möchte bei der Studienplatzvergabe geleistete Dienste berücksichtigen, darunter den Bundesfreiwilligendienst und das freiwillige soziale oder ökologische Jahr.",
    },
  ),
  page(
    "/themen-details/etablierung-von-start-up-centern",
    "Etablierung von Start-Up-Centern",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Gründungszentren an den Hochschulen sollen Gründern in ganz Bayern nach einheitlichen Regeln Unterstützung bieten.",
    },
  ),
  page(
    "/themen-details/fristgerechte-ankuendigung-von-pruefungsterminen",
    "Fristgerechte Ankündigung von Prüfungsterminen",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Studierende sollen den genauen Prüfungstag innerhalb einer landesweit verbindlichen Frist erfahren.",
    },
  ),
  page(
    "/themen-details/pflicht-zur-offenlegung-staatlicher-gelder-durch-studentische-gremien",
    "Pflicht zur Offenlegung staatlicher Gelder durch studentische Gremien",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Studentische Hochschulorgane sollen offenlegen, wie sie öffentliche Mittel verwenden.",
    },
  ),
  page(
    "/themen-details/selbststaendige-anmeldung-zu-wiederholungspruefungen",
    "Selbstständige Anmeldung zu Wiederholungsprüfungen",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Über die Anmeldung zu einem weiteren Prüfungsversuch sollen die Studierenden selbst entscheiden.",
    },
  ),
  page(
    "/themen-details/verzoegerung-des-eintritts-in-die-studentische-krankenversicherung",
    "Verzögerung des Eintritts in die studentische Krankenversicherung",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Eine vor dem Studium abgeschlossene Berufsausbildung soll die Dauer der Familienversicherung über den 25. Geburtstag hinaus verlängern.",
    },
  ),
  page(
    "/themen-details/zertifikatsstudium-start-up-und-gruendertum",
    "Zertifikatsstudium Start-Up und Gründertum",
    [],
    {
      collection: "topics",
      backLink: "/themen",
      summary:
        "Studierende sollen ihre Teilnahme an einem Gründungskurs mit einem Hochschulzertifikat nachweisen können.",
    },
  ),
];
