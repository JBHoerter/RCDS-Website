import {
  columns,
  photos,
  page,
  text,
  cards,
  downloads,
  profiles,
  board,
} from "./content";

const membershipApplication =
  "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_passau/Dokumente/RCDS%20Beitrittserkla%CC%88rung.pdf";

function studies(program: string, semester: string) {
  return (
    `<p><strong>Studiengang:</strong> ${program}</p>` +
    `<p><strong>Semester:</strong> ${semester}. Fachsemester</p>`
  );
}

export const passau = [
  page("/koepfe/vorstand", "Vorstand", [
    text(
      "<p>Der RCDS Passau ist eine der größten Hochschulgruppen an der Universität Passau und gleichzeitig auch eine der größten RCDS-Gruppen in der bundesweit aufgestellten RCDS-Familie.</p>" +
        "<p>Das bedeutet in erster Linie, dass viel ehrenamtliches Engagement gefordert ist, um die Gruppe vor Ort zu koordinieren und sie gegenüber der Universität, dem Landes- und Bundesverband des RCDS und der Öffentlichkeit zu vertreten. Daher setzt sich unser aktueller Vorstand auch aus zehn Personen zusammen, die von der Mitgliederversammlung für ein Jahr gewählt wurden und alle unterschiedliche Arbeitsschwerpunkte haben.</p>" +
        "<p>Solltet ihr Fragen, Anregungen oder Kritik haben, steht euch der gesamte Vorstand jederzeit gerne zur Verfügung.</p>",
    ),
    board([
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/passau/maximilian-becker.webp",
        role: "Vorsitzender",
        email: "vorsitzender@rcds-passau.de",
        biography: studies("Staatswissenschaften", "7"),
      },
      {
        personId: "",
        name: "Frederik Graf von Maldeghem",
        image: "/passau/frederik-graf-von-maldeghem.webp",
        role: "1. stellvertretender Vorsitzender",
        email: "frederik.vonmaldeghem@creas-eu.com",
        biography: studies("European Studies, Staatswissenschaften", "8"),
      },
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/passau/antonia-deutinger.webp",
        role: "2. stellvertretende Vorsitzende",
        email: "deutinger@rcds-bayern.de",
        biography: studies("European Studies, Historische Wissenschaften", "5"),
      },
      {
        personId: "",
        name: "Jakob Klein",
        image: "/passau/jakob-klein.webp",
        role: "3. stellvertretender Vorsitzender",
        biography: studies("Rechtswissenschaften", "5"),
      },
      {
        personId: "",
        name: "Korbinian Deutinger",
        image: "/passau/korbinian-deutinger.webp",
        role: "Schatzmeister",
        biography: studies(
          "Staatswissenschaften, Master Rechtsinformatik",
          "5./3",
        ),
      },
      {
        personId: "",
        name: "Laurenz Lang",
        image: "/passau/laurenz-lang.webp",
        role: "Schriftführer",
        biography: studies("Rechtswissenschaften", "7"),
      },
      {
        personId: "",
        name: "Christian Leitl",
        image: "/passau/christian-leitl.webp",
        role: "Beisitzer",
        biography: studies("Master Business Administration", "3"),
      },
      {
        personId: "",
        name: "Marie Lausterer",
        image: "/passau/marie-lausterer.webp",
        role: "Beisitzerin",
        biography: studies("Rechtswissenschaften", "5"),
      },
      {
        personId: "",
        name: "Martin Schönbrunner",
        image: "/passau/martin-schoenbrunner.webp",
        role: "Beisitzer",
        biography: studies("Rechtswissenschaften", "5"),
      },
      {
        personId: "",
        name: "Nico Schröpfer",
        image: "/passau/nico-schroepfer.webp",
        role: "Beisitzer",
        biography: studies("Rechtswissenschaften", "5"),
      },
    ]),
  ]),
  page("/wir-ueber-uns", "Wir über uns", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Der <strong>Ring Christlich-Demokratischer Studenten</strong> (RCDS) ist der größte und älteste Studentenverband in Deutschland. Er organisiert sich in nahezu allen namhaften deutschen Hochschulstädten.</p>" +
          "<p>Wir verfolgen <strong>konservative, christlich-soziale</strong> und <strong>liberale Werte</strong> innerhalb des Verbandes und in unseren Hochschulgruppen vor Ort. Somit bilden wir fast immer das einzige Bollwerk, das sich gegen radikale Strukturen aller Art an Universitäten einsetzt.</p>" +
          "<p>Der RCDS Passau ist eine politische Hochschulgruppe, der als ein eingetragener Verein organisiert ist. Unsere politische Arbeit leisten wir in den Gremien der studentischen Selbstverwaltung, wie dem Studierendenparlament (StuPa), dem Sprecherrat (Allgemeiner Studentenausschuss/AStA) oder dem Senat.</p>" +
          "<p>Wir sind <strong>parteiunabhängig</strong>. Trotz einem geteiltem <strong>christlich-demokratischen Wertefundament</strong>, besitzen wir über ein weites Spektrum an Ansichten, welche unsere wöchentlichen Diskussionen bereichern. Wir sind als Verein eine Gemeinschaft und bieten Mitgliedern ein Netzwerk auf Landes- und Bundesebene.</p>" +
          "<p>Neben unserer hochschulpolitischen Arbeit kommt bei uns aber auch der Spaß nicht zu kurz. So besuchen wir beispielsweise jedes Jahr zusammen die Passauer Dult und den Christkindlmarkt, haben eine eigene Laufgruppe und unternehmen gemeinsame Ausflüge.</p>",
        illustration: {
          src: "/passau/wir-ueber-uns-1.webp",
          alt: "Kandidaten des RCDS Passau zur Hochschulwahl 2024",
        },
      },
    },
    text(
      "<p><strong>Auszug aus unserer Satzung: § 2 Vereinszweck</strong></p>" +
        "<p>(1) Der Verein hat die Absicht, an der politischen und fachlichen Bildung der Studenten auf überparteilicher und überkonfessioneller Ebene mitzuwirken und den freiheitlichen, demokratischen und rechtsstaatlichen Gedanken durch Wort und Schrift zu vertreten.</p>" +
        "<p>(2) Der Verein bezweckt die soziale, wirtschaftliche und kulturelle Förderung der Studenten der Universität Passau, vor allem, indem er Dienstleistungen zur Förderung dieser Belange der Studenten anbietet.</p>" +
        "<p>(3) Der RCDS Passau ist gewillt, an der Gestaltung des öffentlichen Lebens in diesem Sinne auf der Grundlage der im Grundgesetz der Bundesrepublik Deutschland niedergelegten Grundrechte mitzuarbeiten und sich insbesondere für eine wirksame, verantwortungsvolle Möglichkeit der Vertretung studentischer Interessen einzusetzen. Er beteiligt sich daher an der studentischen Selbstverwaltung.</p>" +
        "<p>(4) Zur Erfüllung dieser Aufgaben wird der RCDS Passau e.V. daher:</p>" +
        "<ol>" +
        "<li>Seminare, Vorträge und Tagungen organisieren</li>" +
        "<li>Die internationale Verständigung fördern, vor allem durch Einladung ausländischer Gruppen und Durchführung von Bildungs- und Begegnungsreisen ins Ausland</li>" +
        "<li>Publikationen zur politischen, fachlichen und intellektuellen Bildung herausgeben sowie für seine Mitglieder Informationen beschaffen und weitergeben</li>" +
        "<li>Serviceangebote für Studenten an der Universität Passau organisieren</li>" +
        "<li>Die Zusammenarbeit mit anderen Gruppen des öffentlichen Lebens pflegen</li>" +
        "<li>Sich an den Wahlen zu den Gremien der studentischen und akademischen Selbst- und Mitverantwortung an der Universität Passau beteiligen.</li>" +
        "</ol>",
    ),
    text(
      `<p>Du möchtest dich bei uns engagieren? Einfach den <a href="${membershipApplication}"><strong>Mitgliedsantrag</strong></a> herunterladen, ausfüllen und zur nächsten Veranstaltung mitbringen! Alternativ kannst du ihn auch gerne an <a href="mailto:info@rcds-passau.de">info@rcds-passau.de</a> schicken. Auch Nicht-Mitglieder können jederzeit ganz unverbindlich und ohne Anmeldung vorbeischauen!</p>` +
        "<p>Wir freuen uns auf dich!</p>",
      "Sei dabei!",
      undefined,
      "/passau/willkommen-2.webp",
    ),
  ]),
  page("/koepfe", "Unsere Köpfe", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Unsere Arbeit als RCDS Passau ist vielseitig, weshalb wir die Rubrik <em>Köpfe</em> in drei verschiedene Bereiche unterteilt haben.</p>" +
          '<p>Der <a href="/koepfe/vorstand"><strong>Vorstand</strong></a> koordiniert die Arbeit der Gruppe und repräsentiert den RCDS Passau e.V. nach außen.</p>' +
          '<p>Die <a href="/koepfe/mandatstraeger"><strong>Mandatsträger</strong></a> sind von uns gestellte Beauftragte und Vertreter des RCDS in den Gremien der studentischen Selbstverwaltung (AStA, Studierendenparlament, Senat). Mitglieder des Senats und des Studierendenparlaments werden von der Studentenschaft in den alljährlichen <a href="https://www.uni-passau.de/universitaet/leitung-und-gremien/wahlamt/">Hochschulwahlen</a> gewählt.</p>' +
          '<p>Der RCDS ist in Deutschland an knapp 100 Hochschulen und Universitäten vertreten. Es ist uns ein besonderes Anliegen, durch unsere <a href="/koepfe/verbandsarbeit"><strong>Verbandsarbeit</strong></a> den <a href="https://www.rcds-bayern.de/">Landesverband</a> (RCDS in Bayern e.V.), den <a href="https://www.rcds.de/">Bundesverband</a> sowie unseren europäischen Dachverband <a href="https://creas-eu.com/">CREAS</a> zu unterstützen.</p>',
        illustration: {
          src: "/passau/koepfe-1.webp",
          alt: "Maximilian Becker, Vorsitzender des RCDS Passau",
        },
      },
    },
    cards([
      ["Vorstand", "/koepfe/vorstand", "", "/passau/koepfe-2.webp"],
      ["Mandatsträger", "/koepfe/mandatstraeger", "", "/passau/koepfe-3.webp"],
      ["Verbandsarbeit", "/koepfe/verbandsarbeit", "", "/passau/koepfe-4.webp"],
    ]),
  ]),
  page("/koepfe/mandatstraeger", "Mandatsträger", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body: '<blockquote><p>"Die Studierenden wirken in der Hochschule durch ihre gewählten Vertreterinnen und Vertreter in den Hochschulorganen nach Maßgabe dieses Gesetzes mit."</p></blockquote>',
        attribution: "Art. 27 Abs. 1 Satz 1 BayHIG",
      },
    },
    text(
      "<p>Um euren Studienalltag zu verbessern, arbeiten wir aktiv in den verschiedenen Hochschulgremien mit. Die Mandatsträger sind von uns gestellte Beauftragte und Vertreter des RCDS in den Gremien der studentischen Selbstverwaltung (AStA, Studierendenparlament, Senat).</p>" +
        '<p>Die Mitglieder des Senats und des Studierendenparlaments werden von der Studentenschaft in den alljährlichen <a href="https://www.uni-passau.de/universitaet/leitung-und-gremien/wahlamt/">Hochschulwahlen</a> gewählt. Wir freuen uns sehr, euch mit fünf Abgeordneten im Studierendenparlament der Universität Passau (StuPa) vertreten zu dürfen. Vielen Dank für euer großes Vertrauen!</p>' +
        "<p>Im StuPa gibt es die Möglichkeit, sich für Beauftragtenposten zu bewerben und in einem bestimmten Bereich die Arbeit des StuPas für die jeweilige Amtszeit zu vertreten und umgekehrt dem StuPa aus diesem Bereich zu berichten.</p>",
    ),
    profiles([
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/passau/antonia-deutinger.webp",
        role: "Senatorin der Universität Passau und Vertreterin des RCDS im Studierendenparlament",
        biography: studies("European Studies, Historische Wissenschaften", "5"),
      },
      {
        personId: "",
        name: "Jonas Irlinger",
        image: "/passau/jonas-irlinger.webp",
        role: "Vertreter des RCDS im Studierendenparlament",
        biography: studies("Rechtswissenschaften", "9"),
      },
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/passau/maximilian-becker.webp",
        role: "Vertreter des RCDS im Studierendenparlament",
        biography: studies("Staatswissenschaften", "7"),
      },
      {
        personId: "",
        name: "Nico Schröpfer",
        image: "/passau/nico-schroepfer.webp",
        role: "Vertreter des RCDS im Studierendenparlament",
        biography: studies("Rechtswissenschaften", "5"),
      },
    ]),
    text(
      "<p>Die studentischen Beauftragten des Studierendenparlaments werden in dessen erster Sitzung gewählt.</p>" +
        "<p><strong>Konstituierung:</strong> 14.10.2026</p>",
      "Weitere Beauftragte",
    ),
  ]),
  page("/koepfe/verbandsarbeit", "Verbandsarbeit", [
    text(
      "<p>Der RCDS ist in Deutschland an knapp 100 Hochschulen und Universitäten vertreten. Um unseren Positionen auch in der Politik Gehör zu verschaffen, arbeiten die 14 Landesverbände und der Bundesverband mit Politikern zusammen, formulieren die Probleme und Interessen der Studenten und stellen unsere Visionen für die Zukunft dar.</p>" +
        '<p>Es ist uns daher ein besonderes Anliegen, durch unsere Verbandsarbeit den <a href="https://www.rcds-bayern.de/"><strong>Landesverband</strong></a> (RCDS in Bayern e.V.), den <a href="https://www.rcds.de/"><strong>Bundesverband</strong></a> sowie unseren europäischen Dachverband <a href="https://creas-eu.com/"><strong>CREAS</strong></a> zu unterstützen.</p>' +
        "<p>Wir als RCDS Passau sind stolz, dass wir traditionell im Landesvorstand und im politischen Beirat des Landesverbandes vertreten sind. Außerdem arbeiten wir in den Gremien des RCDS-Bundesverbandes mit, die die inhaltliche Ausrichtung des RCDS erarbeiten. Die politischen Beiräte im Landes- sowie Bundesverband tagen mehrmals im Jahr und schreiben Anträge, die auf beschlussfassenden Versammlungen beraten, diskutiert und verabschiedet werden.</p>",
    ),
    profiles([
      {
        personId: "",
        name: "Frederik Graf von Maldeghem",
        image: "/passau/frederik-graf-von-maldeghem.webp",
        role: "Stellvertretender Vorsitzender von CREAS, Mitglied des Bundesvorstands und des Bundesfachausschusses Internationales (BFA)",
        biography: studies("European Studies, Staatswissenschaften", "8"),
      },
      {
        personId: "",
        name: "Maximilian Becker",
        image: "/passau/maximilian-becker.webp",
        role: "Stellvertretender Landesvorsitzender des RCDS in Bayern, Mitglied des Bundesfachausschusses Internationales (BFA)",
        biography: studies("Staatswissenschaften", "7"),
      },
      {
        personId: "",
        name: "Antonia Deutinger",
        image: "/passau/antonia-deutinger.webp",
        role: "Mitglied im Landesvorstand als Referentin für Social Media, Mitglied der CREAS Working Group Social Media",
        biography: studies("European Studies, Historische Wissenschaften", "5"),
      },
      {
        personId: "",
        name: "Michael Kleebauer",
        role: "Mitglied im Politischen Beirat des Landesverbands",
        biography: studies("Lehramt", "X"),
      },
      {
        personId: "",
        name: "Korbinian Deutinger",
        image: "/passau/korbinian-deutinger.webp",
        role: "Stellvertretendes Mitglied des Landesschiedsgerichts",
        biography: studies(
          "Staatswissenschaften, Master Rechtsinformatik",
          "5./3",
        ),
      },
      {
        personId: "",
        name: "Jesper Höppe",
        image: "/passau/jesper-hoeppe.webp",
        role: "Mitglied des Bundesfachausschusses Internationales (BFA)",
        biography: studies("Rechtswissenschaften, Staatswissenschaften", "5"),
      },
    ]),
  ]),
  page("/winterball", "Passau – Die Heimat des Winterballs", [
    photos(
      "05.12.2026 – Winterball des RCDS Passau e.V.",
      "/passau/winterball-1.webp",
    ),
    text(
      "<p>Der RCDS Passau e.V. beehrt sich, seine Mitglieder, Förderer und Freunde herzlich zum traditionellen Winterball am Samstag, den 05.12.2026 auf der MS Regina Danubia mit Zwei-Gänge-Menü, Spendentombola und anschließender Afterparty einzuladen.</p>" +
        '<p><strong>Die Anmeldefrist endete am 26.11.2026.</strong> <a href="https://forms.gle/o98MEpnwNLpF9Tq56">Zum damaligen Buchungsformular</a></p>' +
        "<p>Der Preis betrug 45,00 € pro Karte. Darin enthalten waren die Schifffahrt, das Zwei-Gänge-Menü sowie der Eintritt zur Afterparty mit Mitternachtssnack.</p>" +
        "<p>Da nur eine begrenzte Anzahl an Karten verfügbar war, galt das Windhund-Prinzip. Spätere Anmeldungen konnten aus organisatorischen Gründen leider nicht mehr berücksichtigt werden. Buchungsbestätigungen konnten erst verschickt werden, nachdem der vollständige Kartenpreis auf dem Konto des RCDS Passau e.V. eingegangen war. Weitere Hinweise dazu stehen im verlinkten Anmeldeformular.</p>" +
        '<p><strong>Für Rückfragen steht der Gruppenvorstand jederzeit gerne unter <a href="mailto:winterball@rcds-passau.de">winterball@rcds-passau.de</a> zur Verfügung.</strong></p>',
    ),
    columns(
      [
        text(
          "<p>Das Boarding beginnt um 19 Uhr an der Anlegestelle A12 und das Schiff legt um Punkt 19:30 Uhr ab. Nach einer kurzen Begrüßung auf dem Schiff folgt ein Zwei-Gänge-Menü, der Verkauf von Tombola-Losen zugunsten der Passauer Tafel und der feierliche Ballabend.</p>" +
            "<p>Der festliche Teil wird traditionell durch einen Tanz des Gruppenvorsitzenden des RCDS Passau sowie des Landesvorsitzenden des RCDS Bayern eröffnet. Anschließend bleibt für alle Gäste bis zum Anlegen des Schiffs in Passau gegen Mitternacht genug Zeit, selbst das Tanzbein zu schwingen, Fotos zu machen und den Abend bei guter Stimmung an der Bar zu genießen.</p>" +
            "<p>Danach geht es traditionell noch zu einer Afterparty, deren Ort auf dem Schiff bekanntgegeben wird.</p>",
          "Ablaufplan",
        ),
      ],
      [
        text(
          "<p>Die Anfänge des Passauer Winterballs reichen in die frühen 2000er Jahre zurück.</p>" +
            '<p>Auf der RCDS-Bundesdelegiertenversammlung in Berlin im Oktober 2025 wurde der Winterball des RCDS Passau mit dem <a href="https://www.gerd-langguth-preis.de/">Gerd-Langguth-Preis</a> des Rings Christlich-Demokratischer Akademiker (RCDA) in der Kategorie Gold ausgezeichnet.</p>',
          "Die Geschichte des Winterballs",
        ),
      ],
    ),
    columns(
      [
        text(
          "<p><strong>1. Was ist der Winterball?</strong></p>" +
            "<p>Der Winterball ist ein Gala-Abend, auf welchem neben schönem Essen besonders auf Tanz – insbesondere Standardtänze – viel Wert gelegt wird. Der Winterball wird vom RCDS Passau schon seit vielen Jahren ausgerichtet, zunächst an Land und seit nunmehr über 15 Jahren auf einem Donauschiff.</p>" +
            "<p><strong>2. Wie ist der Dresscode?</strong></p>" +
            "<p>Da der Winterball eine gehobene Festivität ist, bitten wir grundsätzlich um Abendgarderobe bzw. Black Tie. Das heißt für die Damen ein Abendkleid, für den Mann einen Smoking. Falls nicht vorhanden, ist selbstverständlich auch ein dunkler Anzug gestattet.</p>" +
            "<p><strong>3. Was genau ist die Tombola?</strong></p>" +
            "<p>Auf dem Winterball gibt es traditionell auch immer eine Spendensammlung für einen guten Zweck. Daher werden nach dem Essen Tombola-Lose verkauft, wobei der gesamte Erlös hieraus der Passauer Tafel e.V. gespendet wird. Zu gewinnen gibt es Preise, welche von Passauer Unternehmen gestiftet wurden.</p>" +
            "<p><strong>4. Muss ich gut tanzen können?</strong></p>" +
            "<p>Nein! Viele der Gäste tanzen nicht oft. Es wird also keiner ausgelacht oder komisch angeschaut, wenn die eine oder andere Figur nicht ganz gelingen will. Hauptsache, ihr habt Spaß dabei! Wer gar nicht tanzen will, kann sich auch an die Bar im Obergeschoss gesellen und dort den Abend in festlicher Atmosphäre bei einem guten Cocktail und/oder einer Zigarre verbringen.</p>" +
            "<p><strong>5. Ist der Winterball eine politische Veranstaltung?</strong></p>" +
            '<p>Nein, der Winterball ist eine reine Vergnügungsfahrt. Obgleich traditionell viele namhafte Mandats- und Funktionsträger zu unseren Gästen zählen, wollen wir niemanden mit Reden oder Grußworten langweilen, weshalb es lediglich eine kurze Begrüßung durch den Gruppen- und den Landesvorsitzenden gibt. Der politische Teil wird am Samstag und Sonntag auf dem Landesausschuss des RCDS in Bayern e.V. diskutiert, welcher in der Universität Passau stattfindet. Zum Winter-LA kannst du dich zu gegebener Zeit auf der Internetseite des <a href="https://www.rcds-bayern.de/termine/">RCDS Bayern</a> anmelden.</p>',
          "FAQ",
        ),
      ],
      [
        text("", "Bildergalerie"),
        photos(
          "Passauer Winterball 2025",
          "/passau/winterball-2.webp",
          "/passau/winterball-3.webp",
          "/passau/winterball-4.webp",
        ),
      ],
    ),
  ]),
  page("/dokumente", "Dokumente", [
    downloads([
      ["RCDS Beitrittserklärung", membershipApplication],
      [
        "Vereinszweck",
        "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_passau/Dokumente/Vereinszweck.pdf",
      ],
    ]),
  ]),
];
