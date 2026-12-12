import type { Site } from "@rcds/contracts";
import type { SiteId } from "./domains";
import { cards, downloads, page, photos, text } from "./content";

export const heroes: Record<SiteId, NonNullable<Site["hero"]>> = {
  bayern: {
    image: "/bayern/start-1.webp",
    panel: {
      title: "Herzlich willkommen beim RCDS in Bayern!",
      description: "Hier erfahrt Ihr mehr über uns:",
      href: "/themen",
    },
  },
  augsburg: {
    image: "/augsburg/start-1.webp",
    panel: {
      title: "Herzlich willkommen beim RCDS Augsburg!",
      description: "Hier erfahrt ihr mehr über uns.",
      href: "/aktuelles",
    },
  },
  bamberg: { image: "/bamberg/start-1.webp" },
  bayreuth: {
    image: "/bayreuth/start-1.webp",
    panel: {
      title: "Herzlich Willkommen beim RCDS Bayreuth",
      description: "Die größte Hochschulgruppe der Festspielstadt!",
    },
  },
  eichstaett: {
    image: "/bayreuth/start-1.webp",
    panel: {
      title: "Der RCDS in Bayern",
      description:
        "Hier findet Ihr wichtige Informationen über den RCDS in Bayern.",
      href: "https://rcds-bayern.de/themen/",
    },
  },
  erlangen: {
    image: "/erlangen/start-1.webp",
    panel: {
      title: "Herzlich willkommen beim RCDS Erlangen!",
      description: "Hier erfahrt ihr mehr über uns.",
      href: "/aktuelles",
    },
  },
  hfp: {
    image: "/bayern/start-1.webp",
    panel: {
      title: "Herzlich willkommen beim RCDS in Bayern!",
      description: "Hier erfahrt Ihr mehr über uns:",
      href: "https://rcds-bayern.de/themen/",
    },
  },
  lmu: {
    image: "/bayern/start-1.webp",
    panel: {
      title: "Herzlich willkommen beim RCDS in Bayern!",
      description: "Hier erfahrt Ihr mehr über uns:",
      href: "https://rcds-bayern.de/themen/",
    },
  },
  nuernberg: {
    image: "/nuernberg/start-1.webp",
    panel: {
      title: "Herzlich Willkommen",
      description: "Hier erfahrt ihr mehr über uns.",
      href: "/wir-ueber-uns",
    },
  },
  passau: {
    image: "/passau/start-1.webp",
    panel: {
      title: "Der RCDS Passau ...",
      description:
        "... vertritt euch und eure Interessen an der Uni Passau sowie im Landes- und Bundesverband des RCDS.",
    },
  },
  regensburg: {
    image: "/regensburg/start-1.webp",
    panel: {
      title: "Herzlich Willkommen beim RCDS Regensburg",
      description: "– einer der größten Hochschulgruppen des RCDS bundesweit!",
    },
  },
  tum: {
    image: "/tum/start-1.webp",
    secondImage: "/tum/start-2.webp",
    panel: {
      title: "Herzlich Willkommen!",
      description: "Hier erfahrt ihr mehr über uns.",
    },
  },
  wuerzburg: { image: "/wuerzburg/start-1.webp" },
};

export const home: Record<SiteId, ReturnType<typeof page>> = {
  bayern: page("/", "Herzlich willkommen beim RCDS in Bayern!", [
    text(
      "<p>Herzlich willkommen auf der Seite des Ring Christlich-Demokratischer Studenten (RCDS) in Bayern e.V. Der RCDS ist mit seinen rund 2.000 Mitgliedern der größte und älteste Studentenverband Bayerns. Wir sind an zahlreichen Hochschulen im Freistaat vertreten und setzen uns an den Hochschulen vor Ort aktiv für die Anliegen der Studenten und eine moderne sowie zukunftsfähige Hochschulpolitik ein.</p> <p>Herzliche Grüße und viel Spaß auf unserer Homepage wünscht Euch<br><br></p> <p>Andreas Weber<br><em>Landesvorsitzender des RCDS in Bayern e.V.</em></p>",
    ),
    photos("Andreas Weber, Landesvorsitzender", "/bayern/willkommen-1.webp"),
    cards(
      [
        [
          "Hochschulgruppen",
          "/hochschulgruppen",
          "Der RCDS Bayern ist durch seine Hochschulgruppen an den meisten bayerischen Hochschulen vertreten. Hier findest Du alle wichtigen Informationen und Kontaktmöglichkeiten zum RCDS an Deiner Hochschule.",
          "/bayern/willkommen-2.svg",
        ],
        [
          "Mitglied werden",
          "/werde-mitglied",
          "Mit ca. 8.000 Mitgliedern an knapp 100 Hochschulen in ganz Deutschland engagieren wir uns für unsere Kommilitonen. Auch Du bist bei uns herzlich willkommen! Wir helfen Dir gerne bei der Kontaktaufnahme mit Rat und Tat zur Seite...",
          "/bayern/willkommen-3.svg",
        ],
      ],
      "weiterlesen …",
    ),
  ]),
  augsburg: page("/", "Herzlich Willkommen beim RCDS Augsburg!", [
    text(
      '<p>Wir sind der "Ring Christlich-Demokratischer-Studenten Augsburg e.V.", auch als RCDS Augsburg abgekürzt. Wir sind eine der politischen Hochschulgruppen an der Universität Augsburg.</p> <p>Wir vertreten Euch aktiv im Konvent und ermöglichen den studienübergreifenden Austausch unter den Studenten und veranstalten zum Beispiel Vorträge und Diskussionen zu unterschiedlichen politischen und aktuellen Themen.</p> <p>Wir treffen uns jeden ersten Dienstag eines Monats um 19:00 Uhr zum Stammtisch.</p> <p>Für weitere Informationen könnt ihr uns gerne anschreiben.</p>',
    ),
    photos("Mitglieder des RCDS Augsburg", "/augsburg/willkommen-1.webp"),
  ]),
  bamberg: page("/", "Herzlich Willkommen beim RCDS Bamberg!", [
    text(
      "<p>Hallo Zusammen!</p> <p>Wir sind der Ring Christlich-Demokratischer Studenten Bamberg – kurz RCDS Bamberg – und setzen uns als politische Hochschulgruppe an der Otto-Friedrich-Universität für die Interessen der Studentinnen und Studenten ein. Unser Ziel ist eine moderne, praxisnahe und zukunftsfähige Hochschulpolitik, die sich an den tatsächlichen Bedürfnissen des studentischen Alltags orientiert. Dafür bringen wir eigene Ideen und Anträge in die universitären Gremien ein und suchen den Austausch mit den Studierenden, der Universitätsleitung sowie Vertretern aus Politik, Wirtschaft und Gesellschaft.</p> <p>Bei uns treffen Politics und Party aufeinander: Neben politischer Arbeit, spannenden Diskussionen und gemeinsamen Veranstaltungen kommen auch gesellige Abende und neue Freundschaften nicht zu kurz. Wenn du Lust hast, neue Leute kennenzulernen, dich einzubringen und gemeinsam etwas zu bewegen, dann komm einfach bei uns vorbei!</p>",
    ),
    photos("Mitglieder des RCDS Bamberg", "/bamberg/willkommen-1.webp"),
  ]),
  bayreuth: page("/", "Wir sind der RCDS Bayreuth:", [
    text(
      "<p>Wir, der Ring Christlich-Demokratischer Studenten an der Universität Bayreuth (kurz: RCDS Bayreuth e.V.), stehen als gemeinnützige Hochschulgruppe für eine konservative Stimme an unserer Universität. Das heißt für uns: Politischen Diskurs und studentischen Spaß durch Veranstaltungen zur politischen Bildung sowie gesellige Abende miteinander zu verbinden.</p> <p>Wir orientieren uns dabei an unserem Symbol – Wagners Walküre – sie steht für einen positiv gelebten Patriotismus und den Widerstand gegen jegliche Formen des Extremismus. Im Alltag leben wir einen liberalen und pragmatischen Konservatismus, der die Lebens- und Studienbedingungen eines jeden Einzelnen verbessert.</p> <p><strong>Unsere Grundsätze im Überblick:</strong></p> <ul> <li> <p><strong>Konservativ:</strong> Bewahren, was sich bewährt hat, und Neues mutig gestalten – auf Basis des christlichen Menschenbildes und der Freiheit jedes Einzelnen.</p> </li> <li> <p><strong>Freiheitlich:</strong> Für uneingeschränkte Wissenschafts- und Meinungsfreiheit, offene Debatten ohne Denkverbote und klare Kante gegen Antisemitismus.</p> </li> <li> <p><strong>Leistungsorientiert:</strong> Gute Lehre, faire Prüfungen und exzellente Forschung, die Chancen schaffen und Leistung fördern.</p> </li> <li> <p><strong>Heimatverbunden:</strong> Bekenntnis zu Bayern, Deutschland und Europa sowie die sichtbare Pflege von Traditionen auf dem Campus.</p> </li> <li> <p><strong>Zukunftsorientiert:</strong> Starke Vernetzung der Universität mit Wirtschaft, Start-ups und Praxis.</p> </li> <li> <p><strong>Wehrhaft:</strong> Verantwortung für unsere Sicherheit und Demokratie übernehmen – durch Bundeswehr-Kooperationen und Schutz der Forschung.</p> </li> </ul> <p>Wenn du gemeinsam mit uns etwas bewegen willst, schau doch einfach mal vorbei!</p> <p><strong>Dein Vorstand des RCDS Bayreuth e.V.</strong></p>",
    ),
    downloads([
      [
        "RCDS Bayreuth Grundsatzprogramm",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/RCDS%20Bayreuth%20Grundsatzprogramm.pdf",
      ],
      [
        "RCDS Bayreuth policy statement",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_bayreuth/RCDS%20Bayreuth%20policy%20statement.pdf",
      ],
    ]),
    text(
      "<h3>Aktualisierung der Mitgliederkartei des RCDS Bayreuth e.V.</h3><p>Wir rufen alle Mitglieder des RCDS Bayreuth e.V. dazu auf, uns bis zum 09.04.2022 ihre aktuellen Daten mitzuteilen oder diese zu bestätigen (falls keine Änderungen vorliegen). </p>",
      "Aktuelles",
    ),
    text(
      "<h3>OFFENER BRIEF</h3><p>Wir - der RCDS Bayreuth - wenden uns mit einem offenen Brief an die Universitätsleitung um unsere Kritik über die nach unserer Auffassung unverhältnismäßigen Maßnahmen zum Infektionsschutz und Einschränkungen zum Ausdruck zu bringen. Gleichzeitig fordern wir die Hochschulleitung zur Umsetzung der Verordnung unter minimaler Belastung für Studenten auf. </p>",
    ),
    text(
      '<p><a href="https://rcds-bayern.de/presse/">Pressemitteilungen</a></p>',
    ),
    text("<p>Aktuell sind keine Termine vorhanden.</p>", "Termine"),
  ]),
  eichstaett: page("/", "Herzlich Willkommen beim RCDS Eichstätt!", [
    text(
      '<p>Liebe Besucher, liebe Mitglieder,</p> <p>hier findet ihr aktuelle Informationen zum RCDS Eichstätt und anstehenden Veranstaltungen.</p> <p>Die barocke Stadt Eichstätt ist nicht nur bekannt für ihre Architektur und die beeindruckende Lage inmitten des Altmühltals, hier befindet sich auch die Katholische Universität Eichstätt-Ingolstadt, die einzige katholische Universität im deutschsprachigen Raum, und mittendrin der RCDS Eichstätt. Wie auch beim RCDS steht für die staatlich anerkannte Universität in kirchlicher Trägerschaf besonders die Freiheit von Forschung und Lehre im Vordergrund.</p> <p>Interessant ist: Um Präsidentin oder Präsident unserer Universität zu werden, braucht es die kirchliche Unbedenklichkeitserklärung "Nihil obstat", lateinisch für "Nichts steht entgegen". Wenn für dich auch nichts entgegen einer Beteiligung am RCDS und somit für die Vertretung unserer Werte steht, dann bist DU hier genau richtig!<br>Deshalb erkunde gerne unsere Webseite und engagiere dich!</p> <p>Dein Vorstand des RCDS Eichstätt</p>',
    ),
    text("<p>Aktuell sind keine Termine vorhanden.</p>", "Termine"),
  ]),
  erlangen: page("/", "Willkommen beim RCDS Erlangen!", [
    text(
      "<p>Wir, der Ring Christlich-Demokratischer Studenten Erlangen e.V., sind eine gemeinnützige politische Hochschulgruppe. Frei nach dem Motto Party &amp; Politics veranstalten wir sowohl Seminare &amp; Veranstaltungen zur politischen Bildung als auch gesellige Abende, Partys und vieles mehr. Treffen könnt Ihr uns außerdem jeden Dienstag im Semester um 20:00 Uhr in unseren Räumlichkeiten im Adenauer-Haus, Neue Straße 34, 91054 Erlangen.</p> <p>Schaut vorbei! </p> <p>Liebe Grüße </p> <p>Der Vorstand des RCDS Erlangen e.V </p>",
    ),
    photos("Mitglieder des RCDS Erlangen", "/erlangen/willkommen-1.webp"),
  ]),
  hfp: page("/", "Herzlich willkommen beim RCDS HfP", [
    text(
      "<p>Liebe Studentinnen und Studenten,</p> <p>Ihr studiert an der Hochschule für Politik München und möchtet Euch auch in diesem Zusammenhang politisch betätigen, Anschluss finden oder einfach nur ein paar Tipps zum Studium? Dann meldet Euch gerne bei uns und wir kommen miteinander ins Gespräch.</p> <p>Euer RCDS HfP e.V.</p>",
    ),
  ]),
  lmu: page("/", "Willkommen beim RCDS an der LMU!", [
    text(
      '<p>Hallo und herzlich willkommen auf der Website des Rings christlich-demokratischer Studenten an der LMU!</p> <p>Parallel zu Studium oder Promotion engagieren sich bei uns über 100 Mitglieder. Auf der Grundlage christlich-sozialer, liberaler und konservativer Werte gestalten wir gemeinsam Hochschulpolitik. Wir treten bei den Hochschulwahlen mit eigenen Listen an und organisieren Vortragsveranstaltungen zu tagesaktuellen Fragen. Bei Universitätsverwaltung und Politik setzen wir uns für studentische Belange, wie zum Beispiel ein 365€-Ticket für den MVV, ein. Hinzu kommen regelmäßige Stammtische und Ausflüge. Gemeinsame Konferenzen und Veranstaltungen wie der traditionelle Winterball in Passau garantieren zudem einen produktiven Austausch mit anderen bayerischen RCDS-Gruppen.</p> <p>Dein Interesse ist geweckt? Dann kontaktiere uns gerne auf <a href="mailto:rcds.lmu@gmail.com">rcds.lmu@gmail.com</a> oder tritt uns direkt über folgenden Link bei: <a href="https://rcds-bayern.de/werde-mitglied/">https://rcds-bayern.de/werde-mitglied/</a>. Einen Einblick in aktuelle Aktivitäten erhältst du zudem auf Instagram<strong> @rcds.lmu.</strong></p> <p>Wir starten ins neue Semester! Hier sind unsere kommenden Veranstaltungen:</p> <ul> <li>Jeden Mittwoch um 12:15 Uhr | Mensastammtisch: Treffpunkt vor der Mensa Leopoldstraße. Kommt gerne spontan vorbei!</li> </ul> <p>Für alle Veranstaltungen außer den Mensastammtisch bitten wir um Anmeldung per Instagram oder E-Mail.</p> <p>Wir freuen uns auf dich!</p> <p>Maja Bergemann</p> <p>Vorsitzender des RCDS an der LMU e.V.</p>',
    ),
  ]),
  nuernberg: page("/", "Herzlich Willkommen beim RCDS Nürnberg e.V.!", [
    text(
      "<p>Der Ring Christlich-Demokratischer Studenten Nürnberg e.V. ist eine gemeinnützige politische Hochschulgruppe der Wirtschaftswissenschaftlichen Fakultät der FAU. Wir wollen Hochschulpolitik an unserer Uni aktiv mitgestaltet und deshalb treten wir jedes Jahr bei den Hochschulwahlen an. Darüber hinaus treffen wir uns zu regelmäßigen Treffen, um uns über aktuelle Themen auszutauschen. Außerdem organisieren wir für die Studenten verschiedene Veranstaltungen wie die Kneipentour, den Erstsemester Infoabend oder Semesteropening Partys.</p> <p>Wenn du Interesse hast bei uns mitzumachen, schreibe uns einfach an. Wir freuen uns auf dich!</p>",
    ),
    text(
      '<p><a href="/aktuelles/aktuelles-details/beerpong-regeln">Beerpong Regeln</a></p><p>Schaue dir die Beerpong Regeln an...</p>',
      "Aktuelles",
    ),
  ]),
  passau: page("/", "Herzlich Willkommen beim RCDS Passau!", [
    text(
      "<p>Liebe Mitglieder, liebe Studenten,</p> <p>herzlich willkommen beim <strong>Ring Christlich-Demokratischer Studenten an der Universität Passau e.V.</strong>!</p> <p>Unsere Gruppe besteht bereits seit der Gründung der Uni Passau vor fast 50 Jahren und ist gleichzeitig ihre größte politische Hochschulgruppe. In der Hochschulpolitik vertreten wir konservative, christlich-soziale und liberale Werte.</p> <p>Wenn auch du dich engagieren möchtest, bist du herzlich eingeladen, an unseren wöchentlichen Stammtischen teilzunehmen. Diese finden jeden Montag im Semester um 20 Uhr c.t. im KSG-Saal über der Gmoa statt.</p> <p>Wir freuen uns auf dich!</p> <p>Maximilian Becker<br><em>Vorsitzender des RCDS Passau e.V.</em></p>",
    ),
    photos("Kandidaten des RCDS Passau", "/passau/willkommen-1.webp"),
    text(
      "<p><strong>26.10.2026: </strong>Stammtisch im KSG-Saal über der Gmoa<strong><br>28.10.2026:</strong> Hochschulgruppeninfonachmittag am Mensavorplatz<strong><br></strong><strong>02.11.2026:</strong> Pubquiz im KSG-Saal über der Gmoa<br><strong>06.11.2026:</strong> Bundesdelegiertenversammlung in Berlin<br><strong>09.11.2026:</strong> Führung durch die Feuerwehr-Hauptwache<br><strong>11.11.2026:</strong> Dies academicus mit Staatsminister Markus Blume MdL<br><strong>11.11.2026:</strong> Tanzkurs<br><strong>16.11.2026:</strong> Stammtisch mit dem Uni-Vizepräsidenten Prof. Harald Kosch<br><strong>19.11.2026:</strong> Tanzkurs mit dem RCDS in Regensburg<br><strong>23.11.2026:</strong> Stammtisch mit Prof. Hidalgo zum Thema Konservatismus<br><strong>25.11.2026:</strong> Tanzkurs<br><strong>30.11.2026:</strong> Winterball-Vorbereitungen im KSG-Saal über der Gmoa<br><strong>04.12.2026:</strong> RCDS-Südkonferenz in Passau<br><strong>05.12.2026:</strong> Winterball<br><strong>06.12.2026:</strong> Winter-Landesausschuss des RCDS Bayern in Passau<br><strong>07.12.2026:</strong> Stammtisch mit der Journalistin und Autorin Julia Ruhs<br><strong>14.12.2026:</strong> Christkindlmarkt<br></p> <p>Weitere Termine werden laufend bekanntgegeben!</p>",
      "Termine",
    ),
    text(
      '<p>Du möchtest dich bei uns engagieren? Einfach den <a href="https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_passau/Dokumente/RCDS%20Beitrittserkla%CC%88rung.pdf"><strong>Mitgliedsantrag</strong></a> herunterladen, ausfüllen und zur nächsten Veranstaltung mitbringen! Alternativ kannst du ihn auch gerne an <a href="mailto:info@rcds-passau.de">info@rcds-passau.de</a> schicken. Auch Nicht-Mitglieder können jederzeit ganz unverbindlich und ohne Anmeldung vorbeischauen!</p> <p>Wir freuen uns auf dich!</p>',
      "Jetzt Mitglied werden!",
      undefined,
      "/passau/willkommen-2.webp",
    ),
  ]),
  regensburg: page("/", "Willkommen beim RCDS Regensburg!", [
    text(
      "<p>Wir begrüßen dich herzlich auf unserer Homepage! Hier findest du alle wichtigen Informationen zu uns und unserer Arbeit. Außerdem kannst du dich über anstehende Veranstaltungen und aktuelle Neuigkeiten informieren.</p> <p>Wenn du Interesse hast bei uns mitzumachen, schreibe uns einfach an. Wir freuen uns auf dich!</p> <p>Dein <strong>RCDS Regensburg</strong></p>",
    ),
    photos("Vorstand des RCDS Regensburg", "/regensburg/willkommen-1.webp"),
    text("<p>Aktuell sind keine Termine vorhanden.</p>", "Termine"),
  ]),
  tum: page("/", "Willkommen beim RCDS an der TUM!", [
    text(
      '<p>Der <strong>Ring Christlich-Demokratischer Studenten an der TU München e.V.</strong> (kurz: <strong>RCDS TUM</strong>) ist eine Hochschulgruppe, die die Hochschulpolitik an unserer Uni aktiv mitgestaltet. Deshalb treten wir jedes Jahr bei den Hochschulwahlen an. Darüber hinaus treffen wir uns zu regelmäßigen Stammtischen, um uns über aktuelle Themen an der TUM auszutauschen.</p> <p>Der <strong>RCDS TUM</strong> ist <strong>ein parteipolitisch unabhängiger und eigenständiger eingetragener Verein</strong>. Wir sehen es nicht als unsere Aufgabe an, die Allgemeinpolitik an die Universität zu tragen. Vielmehr wollen wir hochschulpolitische Belange mithilfe eines <strong>großen, bayern- und bundesweit aktiven Netzwerks</strong> lösen. Als <strong>RCDS TUM</strong> sind wir dabei Teil des <strong><a href="https://rcds.de/">RCDS</a></strong>, des größten Studentenverbands in Deutschland, sowie unseres bayerischen Landesverbands <strong><a href="https://rcds-bayern.de/">RCDS in Bayern e.V.</a></strong>.</p> <p>Wir profitieren vom Austausch und der <strong>Vernetzung mit Studenten vieler anderer Universitäten</strong> und können so unsere Interessen gemeinsam gut vertreten!</p> <p>Wir freuen uns über dein Interesse und eine E-Mail an <strong><a href="mailto:kontakt@rcds-tum.de">kontakt@rcds-tum.de</a></strong>!<br>Schau auch gerne mal auf unseren Seiten bei <strong><a href="https://www.facebook.com/RCDSTUM/">Facebook</a></strong> oder <strong><a href="https://www.instagram.com/rcds.tum/">Instagram</a></strong> vorbei -&gt; @rcds.tum!</p> <p>Unser Grundsatzprogramm und unsere Satzung findest du <strong><a href="/dokumente">hier</a></strong>.</p>',
    ),
  ]),
  wuerzburg: page("/", "Willkommen beim RCDS Würzburg!", [
    text(
      '<p>Liebe Mitglieder, liebe Studentinnen und Studenten,</p> <p>wir, als <strong>Ring Christlich-Demokratischer Studenten Würzburg e.V.</strong> (kurz: <strong>RCDS Würzburg</strong>) sind eine Hochschulgruppe, die die <strong>Hochschulpolitik</strong> der <strong>Julius Maximilians Universität </strong>aktivauf der Grundlage<strong> christlich-sozialer, liberaler </strong>und<strong> konservativer Werte mitgestaltet. </strong>Deshalb treten wir jedes Jahr bei den Hochschulwahlen bzw. der Wahl zum studentischen Konvent an. Darüber hinaus treffen wir uns zu Stammtischen, um uns über aktuelle Themen an der JMU und darüberhinaus auszutauschen.</p> <p>Der <strong>RCDS Würzburg</strong> ist <strong>ein parteipolitisch unabhängiger und eigenständiger eingetragener Verein</strong>. Wir sehen es nicht als unsere Aufgabe an, die Allgemeinpolitik an die Universität zu tragen. Vielmehr wollen wir hochschulpolitische Belange mithilfe eines großen, bayern- und bundesweit aktiven Netzwerks lösen. Dabei sind wir Teil des <strong><a href="https://rcds.de/">RCDS</a></strong>, des größten Studentenverbands in Deutschland, sowie unseres bayerischen Landesverbands <strong><a href="https://rcds-bayern.de/">RCDS in Bayern e.V.</a></strong>. Wir profitieren von der <strong>Vernetzung mit Studenten </strong>vieler anderer Universitäten. Besonders mit den bayerischen RCDS-Gruppen tauschen wir uns auf regelmäßigen gemeinsamen Konferenzen und Veranstaltungen, wie dem traditionellen Winterball in Passau, aus<strong>. </strong></p> <p>Du hast Lust auf diesen <strong>politischen Austausch</strong>, deine <strong>eigenen Ideen einzubringen</strong> und damit die <strong>Hochschulpolitik aktiv mitzugestalten</strong>? Dann schau gerne bei uns vorbei. <br>Wir freuen uns auf dich!</p>',
    ),
    photos("Mitglieder des RCDS Würzburg", "/wuerzburg/willkommen-1.webp"),
  ]),
};
