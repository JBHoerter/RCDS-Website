import {
  photos,
  list,
  page,
  text,
  cards,
  downloads,
  profiles,
  board,
} from "./content";

export const tum = [
  page("/vorstand", "Unser Vorstand", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Die administrativen Aufgaben des <strong>RCDS TU München e.V.</strong> übernimmt die Vorstandschaft. Diese besteht aus den sechs untenstehenden geschäftsführenden Vorständen sowie bis zu sieben Beisitzern. Die geschäftsführende Vorstandschaft wird optional ergänzt durch einen Geschäftsführer.</p>" +
          "<p>Der <strong>Vorsitzende</strong> wird unterstützt von <strong>drei Stellvertretern</strong> und dem <strong>Schriftführer</strong>. Damit wird gewährleistet, dass die administrativen und organisatorischen Aufgaben zu jeder Zeit erfüllt werden können. Des Weiteren ist für alle finanziellen Angelegenheiten der <strong>Schatzmeister</strong> verantwortlich.</p>",
        illustration: {
          src: "/tum/vorstand-1.webp",
          alt: "Gruppenfoto des RCDS TU München bei der Landesdelegiertenversammlung 2024",
        },
      },
    },
    board([
      {
        personId: "",
        name: "Konstantin Berghausen",
        image: "/tum/konstantin-berghausen.webp",
        role: "Vorsitzender",
        email: "vorsitzender@rcds-tum.de",
        biography:
          "<p><strong>Studiengang:</strong><br>M.Sc. Wirtschaftsinformatik</p>",
      },
      {
        personId: "",
        name: "Tobias Hoppermann",
        image: "/tum/tobias-hoppermann.webp",
        role: "Stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong><br>M.Sc. Automotive Engineering</p>",
      },
      {
        personId: "",
        name: "Lucas Romier",
        image: "/tum/rcds-profilbild.webp",
        role: "Stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong><br>M.Sc. Mechatronik &amp; Robotik</p>",
      },
      {
        personId: "",
        name: "Maximilian Labandowsky",
        image: "/tum/rcds-profilbild.webp",
        role: "Stellvertretender Vorsitzender",
        biography: "<p><strong>Studiengang:</strong><br>Physik</p>",
      },
      {
        personId: "",
        name: "Thomas Hartel",
        image: "/tum/thomas-hartel.webp",
        role: "Schatzmeister",
        biography: "<p><strong>Studiengang:</strong><br>B.Sc. Mathematik</p>",
      },
      {
        personId: "",
        name: "Lukas Schleicher",
        image: "/tum/rcds-profilbild.webp",
        role: "Schriftführer",
        biography:
          "<p><strong>Studiengang:</strong><br>Promotion<br>Physik</p>",
      },
    ]),
    text(
      "<ul><li>Josef Garz</li><li>Kristzian Havasi</li><li>Jonas Hörter</li><li>Veith Schillinger</li></ul>",
      "Beisitzer",
    ),
    profiles(
      [
        {
          personId: "",
          name: "Prof. Dr. Maximilian E. Schüle",
          image: "/tum/maximilian-schuele.webp",
          role: "Vorsitzender 2015-2017",
        },
      ],
      "Ehrenvorsitzender",
    ),
    text("", "Ehemalige Vorsitzende", [
      {
        heading: "Amtszeit",
        values:
          "01/2009 - 02/2011\n02/2011 - 03/2013\n03/2013 - 03/2015\n03/2015 - 01/2017\n01/2017 - 01/2018\n01/2018 - 10/2019\n10/2019 - 11/2021\n11/2021 - 12/2022\nSeit 12/2022",
      },
      {
        heading: "Vorsitz",
        values:
          "Antonia Schervier\nDavid Lindner\nJohannes Küchle\nMaximilian E. Schüle\nSilvia Ermer\nChristoph M. Haderer\nSimon Hafner\nJessica Wieger\nKonstantin Berghausen",
      },
    ]),
  ]),
  page("/dokumente", "Dokumente", [
    downloads([
      [
        "Download Grundsatzprogramm RCDS TUM (Stand Juni 2018)",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_tu/Dateien_TUM/RCDS_TUM_Grundsatzprogramm.pdf",
        "Unser Grundsatzprogramm",
      ],
      [
        "Download Satzung RCDS TUM (Stand April 2023)",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_tu/Dateien_TUM/Satzung-TUM-2023-04.pdf",
        "Unsere Satzung",
      ],
    ]),
  ]),
  page("/hochschulwahl", "TUM Hochschulwahl 2026", [
    photos(
      "Unsere Kandidaten für den Senat: Jonas Hörter (CIT), Giulio Galvanetto (ED), Polina Braun (CIT), Louis Ohmstedt (MGT), Konstantin Berghausen (CIT), Josef Garz (MGT)",
      "/tum/hochschulwahl-1.webp",
    ),
    cards([
      ["Essensversorgung", "/hochschulwahl/essensversorgung"],
      ["Ausbau Campus Garching", "/hochschulwahl/ausbau-campus-garching"],
      ["Digitalisierung", "/hochschulwahl/digitalisierung"],
      ["Studienbedingungen", "/hochschulwahl/studienbedingungen"],
      ["Hochschulwahl 2021", "/hochschulwahl21"],
    ]),
  ]),
  page("/themen", "Unsere Themen für die Hochschulwahl", [
    text(
      "<p>Der RCDS an der TUM steht für eine Hochschulpolitik, die Freiheit, Leistung und Verantwortung verbindet. Wir wollen eine Universität, an der Studenten ihr Studium planbar gestalten können, gute Lehre ernst genommen wird und wissenschaftliche Arbeit Raum für Innovation, Forschung und Gründung schafft.</p>" +
        "<p>Unser Anspruch ist eine TUM, die im Alltag besser funktioniert und zugleich ihrem Anspruch als Spitzenuniversität gerecht wird. Dafür setzen wir in diesem Jahr fünf Schwerpunkte.</p>",
    ),
    text(
      "<p>Die TUM erhebt bereits Feedback zur Lehre. Trotzdem nehmen viele Studenten kaum an Evaluationen teil. Das liegt nicht daran, dass sie keine Meinung haben, sondern daran, dass der Nutzen oft nicht sichtbar ist. Wer heute Feedback gibt, sieht häufig nicht, ob daraus tatsächlich etwas folgt.</p>" +
        "<p>Wir wollen deshalb eine TUM-interne Plattform für laufendes Lehrfeedback während des Semesters. Studenten sollen nicht erst am Ende eines Kurses rückmelden können, was schlecht läuft, wenn es für sie selbst bereits zu spät ist. Probleme müssen früher sichtbar werden, damit Lehrende noch im laufenden Semester reagieren können.</p>" +
        "<p>Freie Feedbacktexte sollen dabei nicht einfach ungefiltert veröffentlicht werden. Wir wollen KI nutzen, um Rückmeldungen zu anonymisieren, zu aggregieren und wiederkehrende Kritikpunkte strukturiert zusammenzufassen. So entsteht kein Pranger, sondern ein fairer und konstruktiver Verbesserungsprozess.</p>" +
        "<p>Modulverantwortliche sollen sichtbar zurückmelden, welche Kritikpunkte sie aufnehmen, was sie kurzfristig ändern, was sie für den nächsten Durchlauf verbessern und was sie aus welchen Gründen nicht ändern. Feedback darf kein schwarzes Loch sein.</p>",
      "Evaluationen müssen Folgen haben",
    ),
    text(
      "<p>Die Suche nach Bachelor- und Masterarbeiten ist an vielen Stellen unnötig intransparent. Studenten schreiben zahlreiche Lehrstühle oder Professoren an, bekommen teilweise keine Antwort und wissen oft nicht, welche Themen tatsächlich verfügbar sind. Dadurch hängt ein zentraler Schritt im Studium zu stark von Zufall, persönlichen Kontakten und Hartnäckigkeit ab.</p>" +
        "<p>Das darf bei einem verpflichtenden Teil des Studiums nicht der Normalzustand sein. Wir fordern ein zentrales, TUM-weit nutzbares Portal für Bachelor- und Masterarbeiten.</p>" +
        "<p>Dieses Portal soll offene Themen sichtbar machen, Voraussetzungen klar benennen und eine direkte Bewerbung ermöglichen. Dazu gehören transparente Statusangaben, klare Rückmeldeprozesse und Antwortfristen. Wer eine Abschlussarbeit sucht, sollte nicht auf Vitamin B oder unbeantwortete E-Mails angewiesen sein.</p>" +
        "<p>Die Freiheit der Lehrstühle bei Themen und Auswahl bleibt erhalten. Aber verfügbare Themen müssen sichtbar sein, Bewerbungen dürfen nicht im Nichts verschwinden und der Weg zur Abschlussarbeit muss fairer und planbarer werden.</p>",
      "Kein Abschluss durch Vitamin B",
    ),
    text(
      "<p>Die TUM ist eine unternehmerische Universität. Gleichzeitig ist Gründen für viele Studenten noch zu oft ein Parallelpfad neben dem Studium. Wer aus einer Thesis, einem Forschungsprojekt, einem Lab oder einem technischen Studienprojekt heraus eine Gründungsidee entwickelt, steht schnell vor praktischen Fragen: Wem gehört die Idee? Wie geht man mit IP um? Welche Unterstützung passt wann? Wie kommt man vom Lehrstuhl in die bestehenden Gründungsstrukturen?</p>" +
        "<p>Uns geht es ausdrücklich nicht darum, neue Inkubatoren, neue Förderprogramme oder neue Finanzierungsstrukturen zu schaffen. Mit UnternehmerTUM, TUM Venture Labs und weiteren Angeboten gibt es bereits starke Strukturen. Der Punkt ist ein anderer: Das normale Studium muss stärker so gestaltet werden, dass aus Studienleistungen, Abschlussarbeiten und Forschungsprojekten realistische Gründungspfade entstehen können.</p>" +
        "<p>Wir wollen mehr Startup-Theses, klarere Leitlinien für IP-Fragen, frühere Beratung und bessere Übergänge zwischen Lehrstühlen, Schools, Venture Labs und UnternehmerTUM. Wer an der TUM forscht, entwickelt oder programmiert, soll leichter erkennen können, wann daraus eine Gründung werden kann.</p>" +
        "<p>Gute Ideen dürfen nicht an unklaren Zuständigkeiten, fehlender Orientierung oder schlecht verbundenen Strukturen hängen bleiben. Wir wollen keine Parallelwelt neben dem Studium, sondern ein Studium, das Gründungen aus Forschung und Lehre heraus besser möglich macht.</p>",
      "Aus Forschung Gründung machen",
    ),
    text(
      "<p>Garching ist für viele TUM-Studenten ein zentraler Studienort. Trotzdem funktioniert der Campus im Alltag noch zu oft wie ein reiner Pendelcampus: morgens hin, Vorlesung oder Labor, vielleicht noch kurz lernen, dann wieder weg. Wohnen, Einkaufen, Essen und längeres studentisches Leben vor Ort sind nur begrenzt möglich.</p>" +
        "<p>Wir wollen Garching langfristig vom Pendelcampus zu einem echten Studienort weiterentwickeln. Dazu gehören Wohnraum in Campusnähe, bessere Alltagsversorgung und eine Infrastruktur, die studentisches Leben vor Ort ermöglicht.</p>" +
        "<p>Dabei geht es nicht nur um große Zukunftsprojekte. Auch bestehende Angebote brauchen deutlich mehr Aufmerksamkeit. Studenten brauchen bessere Essensmöglichkeiten nach 14 Uhr, eine insgesamt bessere Mensa- und StuCafé-Versorgung sowie Lernräume, in denen man wirklich länger bleiben kann.</p>" +
        "<p>Zu gut versorgten Lernräumen gehören aus unserer Sicht verlässliche Öffnungszeiten, Klimatisierung, Wasserzugang und Snackmöglichkeiten in der Nähe.</p>" +
        "<p>Neue Wohnprojekte helfen vielen aktuellen Studenten wahrscheinlich nicht mehr unmittelbar. Trotzdem müssen sie jetzt politisch verfolgt werden, damit zukünftige Studenten davon profitieren. Hochschulpolitik darf nicht nur Probleme bearbeiten, die bis zur nächsten Wahl gelöst sind.</p>",
      "Garching vom Pendelcampus zum Studienort machen",
    ),
    text(
      "<p>Nicht alle studentischen Probleme lassen sich direkt an der TUM lösen. Themen wie BAföG, Deutschlandticket, Wissenschaftsfreiheit, Zivilklauseln oder der Umgang mit Antisemitismus werden wesentlich auf Landes- oder Bundesebene geprägt. Trotzdem betreffen sie Studenten unmittelbar.</p>" +
        "<p>Deshalb vertreten wir studentische Interessen nicht nur lokal an der TUM, sondern auch über den RCDS Bayern und politische Kontakte auf Landesebene.</p>" +
        "<p>Beim BAföG setzen wir uns besonders für wohnortspezifische Pauschalen ein. Wer in München studiert, hat andere Wohn- und Lebenshaltungskosten als Studenten an günstigeren Hochschulstandorten. Eine faire Förderung muss diese Realität berücksichtigen.</p>" +
        "<p>Auch das ermäßigte Deutschlandticket bleibt für Studenten wichtig, gerade an einer Universität mit mehreren Standorten. Bezahlbare Mobilität ist Teil guter Studienbedingungen.</p>" +
        "<p>Gleichzeitig stehen wir für Wissenschaftsfreiheit, gegen pauschale Einschränkungen durch Zivilklauseln und klar gegen Antisemitismus an Hochschulen. Hochschulen müssen Orte freier Forschung, demokratischer Debatte und sicherer Studienbedingungen für alle Studenten bleiben.</p>",
      "Studentische Interessen enden nicht am Campus",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Dokumente", "/dokumente"],
      ["Veranstaltungsarchiv", "/aktuelles"],
    ]),
  ]),
  page("/hochschulwahl/essensversorgung", "Essensversorgung", [
    text(
      "<p>Wir fordern folgende Maßnahmen zur Verbesserung der Essensversorgung:</p>",
    ),
    text(
      "<p>Wasserspender sollen in allen StuCafes und Mensen aufgestellt werden und Gläser zur Verfügung gestellt werden. So leisten wir einen wichtigen Beitrag zum Umweltschutz.</p>",
      "Wasserspender",
    ),
    text(
      "<p>Des Weiteren wollen wir erreichen, dass ein neuer Supermarktbetreiber für das Galileo gesucht wird.</p>",
      "Supermarkt im Galileo",
    ),
    text(
      "<p>Wir fordern, dass in der Innenstadt ein Außenbereich für die Mensa geschaffen wird. Speziell bei schönem Wetter eine sinnvolle Ergänzung.</p>",
      "Mensa Außenbereich",
    ),
    text(
      "<p>Die Cafeteria im MPI-Gebäude soll, sobald möglich, auch vom Studentenwerk übernommen werden, um den Studenten ein besseres Preisleistungsverhältnis zu bieten.</p>",
      "StuCafe in der Informatik",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl/ausbau-campus-garching", "Ausbau Campus Garching", [
    text(
      "<p>Unser Hauptanliegen für die kommende Amtszeit is ein nachhaltiger Ausbau des Campus Garching zu einem vollwertigen Campus.</p>" +
        "<p>Dazu sollen folgenden Maßnahmen durchgeführt werden:</p>",
    ),
    text(
      "<p>Wir fordern, dass endlich Wohnheime für eine große Zahl von Studenten in Garching errichtet werden. Falls dies nicht in der Kommunikationszone möglich ist, soll die TUM ihr Gelände dazu zur Verfügung stellen.</p>",
      "Bau von Wohnheimen",
    ),
    text(
      "<p>Auch nach dem Umzug der Fakultät für Elektro und Informationstechnik nach Garching sollen <strong>kostenlose</strong> Parkplätze in ausreichender Zahl für Studenten erhalten bleiben. Denn speziell für Studenten aus dem Norden Münchens ist der Campus schlecht mit öffentlichen Verkehrsmitteln erreichbar.</p>",
      "Erhalt von kostenlosen Parkplätzen",
    ),
    text(
      "<p>Wir stehen dafür ein, dass am Campus Garching zusätzliche Angebote zur Mobilität auf dem Campus geschaffen werden. Besonders für die künftige E-Technik entstehen weite Wege, die vor Allem Studenten mit eingeschränkter Mobilität Probleme bereiten. Als Lösung sehen wir autonome Minibusse und TUM-eigene Leihräder.</p>",
      "Mobilität am Campus",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl/digitalisierung", "Digitalisierung", [
    text(
      '<p>Wir fordern, dass die Fortschritte in der Digitalisierung, die durch die "digitalen Semester" während Corona erreicht wurden, nicht verloren gehen.</p>',
    ),
    text(
      "<p>Der RCDS-TUM fordert, dass auch weiterhin alle großen Vorlesungen aufgezeichnet werden.</p>" +
        "<p>Speziell Vorlesungen, die von Studenten von verschiedenen Standorten besucht werden, sollten aufgezeichnet werden, um zeitraubende und umweltschädliche Standortwechsel zu vermeiden.</p>",
      "Vorlesungsaufzeichnungen",
    ),
    text(
      "<p>Wir setzen uns dafür ein, dass es mehr online-Prüfungseinsichten und somit Prüfungen mit TUMExam geben soll.</p>",
      "Online Prüfungseinsichten",
    ),
    text(
      "<p>Der RCDS-TUM fordert mehr Eduroam-Accesspoints zu errichten.</p>",
      "Besseres Eduroam",
    ),
    text(
      "<p>Um einen pünktlichen Start des Semesters zu gewährleisten, war dieser Schritt Zoom zu nutzen unserer Meinung nach notwendig.<br>Allerdings sollten für die Zukunft selbst gehostete open-source Alternativen eingerichtet werden. Ein Beispiel ist BigBlueButton.</p>",
      "Umstieg auf Open-Source Tools",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl/studienbedingungen", "Studienbedingungen", [
    text(
      "<p>Wir fordern, dass das 29€-Ticket weiterhin beibehalten wird.</p>",
      "29€-Ticket weiterhin",
    ),
    text(
      "<p>Wer schon einmal eine wissenschaftliche Arbeit geschrieben hat, kennt es: Fachrelevante Literatur auch von großen Publishern ist nicht über die Uni-Bibliothek verfügbar. Das wollen wir ändern und auch uns für eine Vereinfachung der Services der Bibliothek stark machen. Denn nur so kann qualitatives wissenschaftliches Arbeiten funktionieren.</p>",
      "E-Books und Paper erweitern",
    ),
    text(
      "<p>Vor Allem in der Prüfungszeit wird der Lernraum knapp. Deswegen wollen wir erreichen, dass ungenutzte Seminarräume, Räume im Galileo etc. in der Prüfungszeit als Lernräume unkompliziert zur Verfügung gestellt werden</p>",
      "Seminarräume als Lernräume",
    ),
    text(
      "<p>Um vor Allem am Wochenende auch fit zu bleiben, fordern wir, dass mehr Getränke-, Snack- und Kaffeeautomaten in der Nähe der Lernräume aufgestellt werden.</p>",
      "Snackautomaten & Wasserspender",
    ),
    text(
      "<p>Wir fordern einen Außenbereich für die Mensa in der Innenstadt.</p>",
      "Außenbereich Mensa",
    ),
    cards([
      ["Hochschulwahl", "/hochschulwahl"],
      ["Themen", "/themen"],
    ]),
  ]),
  page("/hochschulwahl21", "Hochschulwahl 2021", [
    cards([
      ["Senat", "/hochschulwahl21/senat"],
      ["School of Management", "/hochschulwahl21/management"],
      ["Essensversorgung", "/hochschulwahl21/essensversorgung"],
      ["Campus Garching", "/hochschulwahl21/garching"],
      ["Digitalisierung", "/hochschulwahl21/digitalisierung"],
      ["365-Euro-Ticket", "/hochschulwahl21/ticket"],
      ["Lehre", "/hochschulwahl21/lehre"],
    ]),
  ]),
  page("/hochschulwahl21/senat", "Unsere Kandidaten für den Senat", [
    {
      type: "People",
      props: {
        id: "",
        heading: "",
        layout: "profile",
        people: [
          {
            personId: "",
            name: "Simon Hafner",
            image: "/tum/wahl-simon-hafner.webp",
            role: "Senat",
            biography:
              "<p><strong>Studiengang:</strong></p>" +
              "<p>Mechatronik und Robotik (M.Sc.)</p>" +
              "<p><strong>Deshalb kandidiere ich:</strong></p>" +
              "<p>Ich kandidiere für den Senat, um für die Interessen der Studenten im Senat der TUM einzutreten. Hier bei will ich für pragmatische Lösungsansätze und eine liberale Hochschule eintreten.<br>Uns stehen, abgesehen von Corona, große Herausforderungen als TUM bevor, z.B. der Transformationsprozess von Fakultäten zu Schools. Ich möchte außerdem, dass die Entwicklung des neuen Standorts für die Luft- und Raumfahrt Fakultät in Ottobrunn, sowie der Umzug der E-Technik Fakultät nach Garching zum Vorteil der Studenten werden und nicht neue Einschränkungen mit sich bringen.<br>Im Zuge dessen liegt mir die Entwicklung des Campus Garching zu einem vollwertigen Campus sehr am Herzen.<br>Deswegen bitte ich bei der Hochschulwahl am 06.07. dem RCDS-TUM eure Stimme zu geben.</p>",
          },
          {
            personId: "",
            name: "Lisa Craiss",
            image: "/tum/wahl-lisa-craiss.webp",
            role: "Senat",
            biography:
              "<p><strong>Studiengang:</strong></p>" + "<p>TUM-BWL (M.Sc.)</p>",
          },
          {
            personId: "",
            name: "Alexander Müller",
            image: "/tum/wahl-alexander-mueller.webp",
            role: "Senat",
            biography:
              "<p><strong>Studiengang:</strong></p>" +
              "<p>Physics (Applied and Engineering)</p>" +
              "<p><strong>Deshalb kandidiere ich:</strong></p>" +
              "<p>Darum kandidiere ich: Ich kandidiere für eine Studentenvertretung, die ideologiefrei arbeitet und sich auf die Belange der Studenten im hochschulpolitischen Kontext konzentriert. Des weiteren sind mir die Aufwertung des Garchinger Campus zu einem vollwertigen Campus inkl. genügend Studentenwohnheimen sowie eine möglichst einfache und schnelle Rückkehr zur Präsenzlehre sehr wichtig, um so das studentische Leben wieder aufleben zu lassen.</p>",
          },
          {
            personId: "",
            name: "Adrián Löwenberg",
            image: "/tum/wahl-adrian-loewenberg.webp",
            role: "Senat",
            biography:
              "<p><strong>Studiengang:</strong></p>" +
              "<p><strong>TopMath Master</strong></p>" +
              "<p><strong>Deshalb kandidiere ich:</strong></p>" +
              "<p>Mein Name ist Adrián Löwenberg, ich komme aus Madrid und studiere im 2. Semester des TopMath Masters. Wie die meisten von euch war ich kein großer Fan von Hochschulpolitik, weil ich sie immer als fremd empfunden habe und hatte das Gefühl, man könnte damit nichts verändern.</p>" +
              "<p>Im RCDS habe ich aber eine Gruppe engagierter Leute aus allen Fachrichtungen kennengelernt, die entschieden für eine bessere und konkurrenzfähigere TUM und für demokratischere Hochschulpolitik stehen. In der TUM und in Bayern habe ich ein neues Zuhause gefunden, wo ich immer aufs Neue herausfordert werde, jetzt möchte ich etwas zurückgeben.</p>",
          },
          {
            personId: "",
            name: "Jessica Wieger",
            image: "/tum/wahl-jessica-wieger.webp",
            role: "Senat",
            biography:
              "<p><strong>Studiengang:</strong></p>" +
              "<p>TUM-BWL (B.Sc.)</p>" +
              "<p><strong>Deshalb kandidiere ich:</strong></p>" +
              "<p>Für mich war schon immer klar, wenn man sich nicht einbringt, soll man sich auch nicht beschweren. Die Corona Pandemie stellt uns vor unbekannte Herausforderungen. Wie können Prüfungen digital durchgeführt werden? Was passiert mit den Zusagen zum Auslandssemester, die nicht angetreten werden konnten? Wie können Praktika digital durchgeführt werden? Diese Fragen und viele mehr mussten und müssen geklärt werden. Ich möchte studentenfreundliche Lösungen erarbeiten und aktiv in den Diskussionsprozess einbringen. Zusammen können wir unsere Zukunft an der TU-München gestalten.</p>" +
              "<p>Dafür haben wir Senatoren, welche euch repräsentieren. Ich würde mich freuen, wenn ihr mir euer Vertrauen mit eurer Stimme aussprecht.</p>",
          },
          {
            personId: "",
            name: "Reinhard Wiesmayr",
            image: "/tum/wahl-reinhard-wiesmayr.webp",
            role: "Senat",
            biography:
              "<p><strong>Studiengang:</strong></p>" +
              "<p>Master Elektrotechnik und Informationstechnik</p>" +
              "<p><strong>Deshalb kandidiere ich:</strong></p>" +
              "<p>Ich setze mich dafür ein, dass unser Studium an der TUM weiterhin international zur Spitze gehört. Mit pragmatischen aber nachhaltigen Lösungen soll die TUM auch in Zukunft wettbewerbsfähig sein.</p>" +
              "<p>Forschungspartnerschaften mit der Industrie sind auch weiterhin ein wichtiges Standbein für technologische und fachliche Vernetzung der Universität und ermöglichen spannende Abschlussarbeiten.</p>",
          },
        ],
      },
    },
  ]),
  page("/hochschulwahl21/management", "School of Management 2021", [
    profiles([
      { personId: "", name: "Lisa Craiss", role: "TUM School of Management" },
      {
        personId: "",
        name: "Jessica Wieger",
        role: "TUM School of Management",
      },
    ]),
  ]),
  page("/hochschulwahl21/essensversorgung", "Essensversorgung", [
    text(
      "<p>Wir fordern folgende Maßnahmen zur Verbesserung der Essensversorgung:</p>",
    ),
    text(
      "<p>Wasserspender sollen in allen StuCafes und Mensen aufgestellt werden und Gläser zur Verfügung gestellt werden. So leisten wir einen wichtigen Beitrag zum Umweltschutz</p>",
      "Wasserspender",
    ),
    text(
      "<p>Des Weiteren wollen wir erreichen, dass ein neuer Supermarktbetreiber für das Galileo gesucht wird.</p>",
      "Supermarkt im Galileo",
    ),
    text(
      "<p>Wir fordern, dass eine der Getränke-Bars durch eine dritte Salatbar in der Mensa Garching ersetzt wird, um die Schlangen zu verkürzen.</p>",
      "Verbesserung neue Mensa",
    ),
    text(
      "<p>Wir fordern, dass in der Innenstadt ein Außenbereich für die Mensa geschaffen wird. Speziell wegen Corona eine sinnvolle Ergänzung.</p>",
      "Mensa Außenbereich",
    ),
    text(
      "<p>Die Cafeteria im MPI-Gebäude soll, sobald möglich, auch vom Studentenwerk übernommen werden, um den Studenten ein besseres Preisleistungsverhältnis zu bieten.</p>",
      "StuCafe in der Informatik",
    ),
    text(
      "<p>Wir fordern, dass der Studentenrabatt im Vorhölzer Forum wieder vollständig eingeführt wird.</p>",
      "Studentenrabatt im Vorhölzer",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/garching", "Campus Garching 2021", [
    text(
      "<p>Die Gruppe warb bei der Wahl 2021 für studentisches Wohnen und eine bessere Anbindung des Standorts Garching.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/digitalisierung", "Digitalisierung 2021", [
    text(
      "<p>Aufzeichnungen und die digitale Einsicht in Prüfungen gehörten 2021 zu unseren Forderungen.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/ticket", "365-Euro-Ticket 2021", [
    text(
      "<p>Im Wahlprogramm 2021 forderte der RCDS ein Jahresticket für 365 Euro.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page("/hochschulwahl21/lehre", "Lehre 2021", [
    text(
      "<p>Auch nach der Rückkehr in den Hörsaal sollten Vorlesungen zusätzlich als Aufzeichnung bereitstehen.</p>",
    ),
    cards([["Wahlarchiv", "/hochschulwahl21"]]),
  ]),
  page(
    "/aktuelles/events-details/tanzkurs-50",
    "Tanzkurs",
    [
      text(
        "<p>Pünktlich zur Ball-Saison bieten wir wieder unseren Tanz-Crashkurs an!</p>",
      ),
    ],
    {
      date: "2019-12-12",
      location: "StudiTUM Innenstadt",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:00",
      endTime: "21:00",
    },
  ),
  page(
    "/aktuelles/events-details/besuch-der-ringvorlesung-umwelt-und-stammtisch",
    "Besuch der Ringvorlesung Umwelt und Stammtisch",
    [
      text(
        "<p>Wir besuchen die Ringvorlesung Umwelt.</p>" +
          "<p>Anschließend machen wir unseren Stammtisch in einer Kneipe in der Nähe.</p>" +
          "<p>Gäste und Interessenten sind herzlich eingeladen!</p>",
      ),
    ],
    {
      date: "2019-11-27",
      location: "CARL VON LINDE HÖRSAAL TUM",
      collection: "events",
      backLink: "/aktuelles",
      time: "19:30",
      endTime: "23:00",
    },
  ),
  page(
    "/aktuelles/events-details/Konst_Sitzung_WS1819_1",
    "Konstituierende Sitzung",
    [
      text(
        "<p>Liebe Freunde,<br>seit unserer Mitgliederversammlung ist bereits einiges an Zeit vergangen. Nachdem jetzt die meisten von euch mit den Klausuren fertig sind, lade ich euch hiermit zu unserer Konstituierenden Sitzung ein.<br>Diese findet am Dienstag, den 9. April 2019 im Alten Simpl (Türkenstraße 57, 80799 München) statt.</p>" +
          "<p>Die Sitzung ist offen für alle Gruppenmitglieder, daher würde es mich sehr freuen, möglichst viele von euch begrüßen zu dürfen.</p>",
      ),
      downloads([
        [
          "Tagesordnung",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_muenchen_tu/Einladungen_TUM/Einladung_Konstituierende_Sitzung.pdf",
        ],
      ]),
    ],
    {
      date: "2019-04-09",
      location: "Alter Simpl (Türkenstraße 57, 80799 München)",
      collection: "events",
      backLink: "/aktuelles",
      time: "18:30",
      endTime: "21:00",
    },
  ),
  page("/aktuelles", "Veranstaltungsarchiv", [list("events")]),
];
