import { photos, page, text, downloads, list, profiles } from "./content";

function justifiedText(body: string, heading = "") {
  return {
    type: "TextBlock" as const,
    props: { id: "", heading, body, justify: true },
  };
}

const landtagTitle =
  "Zu Gast im Bayerischen Landtag – RCDS Erlangen bei Staatsminister Joachim Herrmann";
const landtag = {
  body:
    "<p>Auf Einladung unseres bayerischen Innenministers Joachim Herrmann durfte der RCDS Erlangen am 25. Juni mit einer großen Delegation den Bayerischen Landtag besuchen – gemeinsam mit der Seniorenunion Erlangen.</p>" +
    "<p>Höhepunkt des Besuchs war die Teilnahme an einer Plenarsitzung, bei der wir live miterleben konnten, wie im Maximilianeum politische Entscheidungen getroffen werden. Im Anschluss ging es ins Bayerische Staatsministerium des Innern, für Sport und Integration, wo wir mit Staatsminister Joachim Herrmann in einen angeregten Austausch über aktuelle Themen der Landes- und Bundespolitik treten durften.</p>" +
    "<p>Ein besonderer Dank gilt dabei Joachim Herrmann: Vielen Dank für die Einladung, die spannenden Einblicke und den offenen Austausch!</p>",
  illustration: {
    src: "/erlangen/aktuelles-2.webp",
    alt: "Der RCDS Erlangen zu Gast bei Joachim Herrmann im Bayerischen Landtag",
  },
};

export const erlangen = [
  page("/vorstand", "Der Vorstand", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Liebe Freunde des RCDS Erlangen,</p>" +
          "<p>der RCDS Erlangen ist eine der ältesten und bedeutendsten RCDS-Hochschulgruppen in Deutschland. Das bringt selbstverständlich auch Verantwortung und einiges an Arbeit mit sich. Wir treten für den Erhalt konservativer, liberaler und christlich-sozialer Werte ein und engagieren uns ehrenamtlich für hochschulpolitische Ziele und Verbesserungen des Studiums und der Lehre an der FAU, in Bayern, Deutschland und Europa.</p>" +
          "<p>Um die Arbeit der Gruppe zu koordinieren und unsere Interessen über Erlangen hinaus zu vertreten und umzusetzen, konstituiert sich nach den Wahlen auf unserer Mitgliederversammlung jedes Jahr ein bis zu sechsköpfiger Gruppenvorstand.</p>" +
          "<p>Für Fragen und Anregungen steht Euch der gesamte Vorstand jederzeit zur Verfügung.</p>" +
          "<p><em>Euer Lukas</em></p>",
        illustration: {
          src: "/erlangen/vorstand-1.webp",
          alt: "Der Vorstand des RCDS Erlangen",
        },
        justify: true,
      },
    },
    profiles([
      {
        personId: "",
        name: "Lukas Jall",
        image: "/erlangen/lukas-jall.webp",
        role: "Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p><p><strong>Semester:</strong> 7. Fachsemester</p>",
        email: "vorsitzende@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Maya Djanatliev",
        image: "/erlangen/maya-djanatliev.webp",
        role: "Stellvertretende Vorsitzende",
        biography:
          "<p><strong>Studiengang:</strong> Wirtschaftsinformatik</p><p><strong>Semester:</strong> 5. Fachsemester</p>",
        email: "stellv@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Maximilian Dirauf",
        image: "/erlangen/maximilian-dirauf.webp",
        role: "Stellvertretender Vorsitzender",
        biography:
          "<p><strong>Studiengang:</strong> Medizin</p><p><strong>Semester:</strong> 7. Fachsemester</p>",
        email: "stellv@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Jakob Stuber",
        image: "/erlangen/jakob-stuber.webp",
        role: "Schatzmeister",
        biography:
          "<p><strong>Studiengang:</strong> Wirtschaftsingenieurwesen</p><p><strong>Semester:</strong> 5. Fachsemester</p>",
        email: "schatzmeister@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Oliver Lohnert",
        image: "/erlangen/oliver-lohnert.webp",
        role: "Geschäftsführer",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p><p><strong>Semester:</strong> 3. Fachsemester</p>",
        email: "gf@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Jonas Forster",
        image: "/erlangen/jonas-forster.webp",
        role: "Schriftführer",
        biography:
          "<p><strong>Studiengang:</strong> Jura</p><p><strong>Semester:</strong> 5. Fachsemester</p>",
        email: "sf@rcds-erlangen.de",
      },
      {
        personId: "",
        name: "Jessica Leisner",
        image: "/erlangen/jessica-leisner.webp",
        role: "Referentin für Organisation",
        biography:
          "<p><strong>Studiengang:</strong> Chemie</p><p><strong>Semester:</strong> 2. Fachsemester</p>",
      },
      {
        personId: "",
        name: "Sarah Bezold",
        image: "/erlangen/sarah-bezold.webp",
        role: "Referentin für Social Media",
        biography:
          "<p><strong>Studiengang:</strong> Molekulare Medizin</p><p><strong>Semester:</strong> 5. Fachsemester</p>",
      },
    ]),
  ]),
  page("/geschichte", "Geschichte des RCDS Erlangen", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Unsere Hochschulgruppe wurde erstmals im Jahr 1946 erwähnt. Sie gilt neben Eichstätt, München und Würzburg als eine der ersten christlich-demokratischen Studentengruppierungen in Bayern. Die amerikanischen Vorbehaltsrechte schränkten das Wirken und Handeln der bürgerlichen Studentengruppen jedoch stark ein, denn zu dieser Zeit war „jede parteiliche Tätigkeit“ an den Hochschulen verboten.</p>" +
          "<p>Im Jahre 1947 fand ein Zusammenschluss der bis dahin vier aktiven Gruppen statt und es entwickelte sich nach und nach der Landesverband RCDS in Bayern e.V. Zu Beginn der politischen Arbeit des RCDS wurde das konservative Wählerpotential mehrheitlich durch (vorwiegend katholische) Studentenverbindungen und Studentengemeinden bestimmt, weshalb der RCDS anfangs eher eine Nebenrolle in der Hochschulpolitik spielte.</p>" +
          "<p>Der heutige Bundesverband des RCDS wurde schließlich auf der ersten Bundesdelegiertenversammlung im August 1951 in Bonn offiziell gegründet.</p>" +
          "<p>Im Jahre 1952 wurde unsere Gruppe an der Friedrich-Alexander-Universität in Erlangen offiziell ins Leben gerufen.</p>" +
          "<p>Mit Beginn der 1960er Jahre konnte der RCDS seine Position in den Studentenparlamenten zeitweilig stärken, geriet jedoch infolge der Studentenbewegung wieder in die Defensive. Als zu Beginn der 1990er Jahre die einstmals mehrheitlich vertretenen, linken Studentenverbände zusammenbrachen, konnte der RCDS wieder verstärkt in der Hochschulpolitik Fuß fassen und sich für die Interessen der Studenten einsetzen.</p>" +
          "<p>Wir sind stolz, dass aus unserer Gruppe in Erlangen bereits mehrere politische Persönlichkeiten hervorgegangen sind. Einer unserer Gründungsväter Dr. Wilhelm Vorndran war in seiner Studienzeit stellv. Landesvorsitzender des RCDS in Bayern e. V. und bekleidete von 1990 bis 1994 das Amt des Landtagspräsidenten.</p>" +
          "<p>Unter anderem hatte auch der Bayerische Staatsminister des Inneren Joachim Herrmann von 1977 bis 1978 den Vorsitz inne und wurde im Jahre 1979 zum Landesvorsitzenden gewählt. Er engagierte sich auch von 1977 bis 1982 alljährlich in verschiedenen Kollegial- und Studentenvertretungsorganen der FAU.</p>" +
          "<p>Auch der CSU-Politiker Dr. Kurt Höller, der jahrelang in der Erlangener Hochschulpolitik mitwirkte, wurde nach seiner Amtszeit als Vorsitzender in Erlangen später zum bayerischen Landesvorsitzenden gewählt.</p>" +
          "<p>Weitere namhafte Mitglieder des RCDS sind unter anderem Wolfgang Schäuble, Thomas de Maizière oder Heiner Geißler.</p>" +
          "<p>Der Bundesvorsitzende des RCDS ist zugleich beratendes Vorstandsmitglied der CDU, was eine direkte Einbringung studentischer Interessen auf höchster politischer Ebene ermöglicht.</p>" +
          "<p>Der RCDS Erlangen ist im Landesverband RCDS in Bayern e.V. sowie im Bundesverband organisiert und in den verschiedensten Ebenen wie Landesvorstand oder Politischer Beirat aktiv. Bis heute trifft sich der RCDS Erlangen jeden Dienstag in den Räumen des Konrad-Adenauer-Hauses in Erlangen und tritt für die Belange der Studentinnen und Studenten der Friedrich-Alexander-Universität in Erlangen-Nürnberg ein.</p>",
        illustration: {
          src: "/erlangen/geschichte-1.webp",
          alt: "25 Jahre RCDS Erlangen im Jahr 1977",
        },
        justify: true,
      },
    },
  ]),
  page("/themen", "Unsere Themen", [
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "",
        body:
          "<p>Wir setzen uns für Eure Interessen in einer Vielzahl von Gremien der FAU ein. So sind wir unter anderem im studentischen Konvent, Fachschaftsvertretungen (FSV) sowie Fakultätsräten, verschiedensten Kommissionen und Referaten vertreten.</p>" +
          '<p>Unten könnt Ihr sehen, welche Forderungen und Ziele von uns unter anderem verfolgt werden. Die Liste ist aber natürlich nicht abschließend, dafür gibt es einfach viel zu viele kleinere Themen und Angelegenheiten, denen wir uns widmen und topaktuelle Thematiken, die besonders schnelles Handeln erfordern. Größere Rahmenthemen findet Ihr übrigens zudem noch auf der Seite unseres Landesverbandes <a href="https://rcds-bayern.de/themen/">RCDS in Bayern</a> sowie bei unserem <a href="https://www.rcds.de/wahlkampf/positionen/">Bundesverband</a>.</p>',
        illustration: {
          src: "/erlangen/themen-1.webp",
          alt: "Universitätsgebäude der FAU in Erlangen",
        },
        justify: true,
      },
    },
    justifiedText(
      "<p>Die Digitalisierung an der FAU bietet enorme Chancen, um Studium und Verwaltung effizienter und einfacher zu gestalten. Leider erleben Studierende jedoch noch zu oft das Gegenteil: verschiedene Plattformen, parallele Systeme und komplizierte Abläufe erschweren den Studienalltag. Besonders deutlich wird dies bei der Nutzung von StudOn und Campo – zwei zentrale Systeme, die bisher nicht konsequent miteinander verzahnt sind.</p>" +
        "<p>Für uns als RCDS Erlangen ist klar: Wir brauchen eine einheitliche, benutzerfreundliche Plattform, die Lehre, Prüfungsverwaltung und organisatorische Prozesse an einem Ort bündelt. Studierende sollten sich nicht mehr mit doppelten Logins, unübersichtlichen Schnittstellen oder unnötiger Bürokratie herumschlagen müssen. Digitalisierung darf kein Hindernis sein, sondern muss den Studienalltag erleichtern.</p>" +
        "<p>Deshalb setzen wir uns dafür ein, dass die FAU digitale Strukturen modernisiert, Prozesse klar und transparent gestaltet und eine funktionierende Schnittstelle zwischen StudOn und Campo schafft. Unser Ziel ist es, die Universität nicht nur technisch auf den neuesten Stand zu bringen, sondern auch die Verwaltung spürbar zu entlasten und den Studierenden mehr Freiraum für das Wesentliche zu geben: ihr Studium, ihre Forschung und ihr Engagement.</p>" +
        "<p>Das wollen wir anpacken!</p>",
      "Digitalisierung und Bürokratieabbau an der Uni",
    ),
    justifiedText(
      "<p>An der FAU gibt es derzeit eine Reihe ungenutzter und wenig ansehnlicher Flächen. Diese ökologisch wertvoll umzugestalten und so als Universitäten eine Vorreiterrolle für umweltverträgliche Gebäudegestaltung einzunehmen ist nicht nur ein wichtiges Zeichen, sondern verbessert die Atmosphäre auf dem Unigelände merklich. Als potentielle Flächen sehen wir versiegelte Flächen, die auf unbestimmte Zeit nicht oder nicht vollständig genutzt werden. Dazu zählen unter anderem versiegelte Böden, Flachdächer und auch vertikale Flächen. Ungenutzte oder zwischenliegende Areale, die nur geringfügig oder mit Schotter bedeckt sind, können ebenso umgestaltet werden.</p>",
      "Renaturierung ungenutzter Flächen",
    ),
    justifiedText(
      "<p>Der Gang in eine unserer Mensen und Cafeterien stellt für die meisten Studenten einen festen Bestandteil Ihres Unialltags dar. Leider können aber bei Weitem noch nicht alle Studenten das Angebot nutzen. So beginnt die Essensausgabe in der Mensa am Langemarckplatz beispielweiße um 11:15 Uhr und endet um 14:15 Uhr. Wenn man also von 12:15 bis 13:45 Uhr noch in einer Vorlesung, Übung, etc. ist, besteht kaum noch die Möglichkeit, rechtzeitig anzukommen, um noch in Ruhe zu Mittag essen zu können. Daher fordern wird eine Verlängerung der Ausgabezeiten sowie der Mensaöffnungszeiten um je 30 Minuten.</p>",
      "Längere Mensaöffnungszeiten",
    ),
    justifiedText(
      "<p>In einigen anderen Universitätsstädten ist es schon gang und gäbe, wir fordern es auch für die Studenten der FAU: Die Öffnung und Essensausgabe auch am Abend. Das Angebot der Mensen in Erlangen und Nürnberg wird rege genutzt und bekanntlich sind wir Studenten oft auch nur klamm bei Kasse. Warum also nicht auch abends die Mensa am Langemarckplatz mit einem etwas reduzierten Angebot und einer guten Mischung aus vegetarischen und fleischhaltigen Gerichten öffnen?</p>",
      "Mensaöffnung auch am Abend",
    ),
    justifiedText(
      "<p>Neben einer größeren Vielfalt steht für uns fest, dass der Einsatz von regionalen, saisonalen, frischen, gesunden, nachhaltigen und qualitativ hochwertigen Zutaten der richtige Weg ist. Gepaart mit erweiterter Transparenz über Herkunft und Inhaltsstoffe der Speisen lässt sich so ein Mensa-Angebot erreichen, für das jeder Student gerne auch einen Euro mehr ausgibt.</p>",
      "Besseres Mensa-Essen",
    ),
    justifiedText(
      "<p>Da ein Studium ohne Internetzugang nahezu unmöglich geworden ist, sollte die FAU unserer Meinung nach jedem Studenten die Möglichkeit geben, in jedem Hörsaal online zu sein. Es muss gesichert sein, dass Online-Skripte, die häufig erst kurz vor der entsprechenden Vorlesung auf StudOn etc. hochgeladen werden, jedem Studenten zugängig sind. Dazu ist ein Ausbau zu zuverlässigen W-LAN-Netzwerken in allen Hörsälen längst überfällig.</p>",
      "Flächendeckendes W-LAN",
    ),
    justifiedText(
      "<p>Beim sogenannten „Gendern“ wird nicht zwischen grammatischem Geschlecht (genus) und sozialem Geschlecht (sexus) unterschieden, weshalb das im Deutschen übliche generische Maskulinum (z.B. „die Studenten“ als Bezeichnung sowohl für Studentinnen als auch für Studenten) von dessen Vertretern abgelehnt wird. Damit sich jeder angesprochen fühle, sollen komplizierte Konstruktionen wie Professor*innen, DozentX oder nominalisierte Partizipformen wie Studierende verwendet werden. Problematisch ist hierbei, dass Studenten bei Nichtanwendung entsprechender Empfehlungen zunehmend unter Druck geraten, Ihr Sprach- und Schreibverhalten anzupassen. Wir treten entschieden gegen diesen ideologischen Eingriff in unsere Sprache durch eine Pflicht zum Gendern ein. Punktabzüge wegen der richtigen Anwendung der deutschen Rechtschreibregeln dürfen für keinesfalls eintreten.</p>",
      "Keine Genderpflicht",
    ),
    justifiedText(
      "<p>Die Toiletten an unserer Uni sind wahrlich oft nicht die schönsten. Hier muss gründlich saniert werden und zur Gewährleistung einer guten Hygiene auch immer Seife und ergänzend Desinfektionsmittelspender verfügbar sein. Der flächendeckende Ausbau behindertengerechter WCs ist ebenso ein dringend notwendiges Anliegen.</p>" +
        "<p>Unisextoiletten, bei denen alle Geschlechter nur noch gemeinsame Toiletten haben, stellen aber keine begrüßenswerte Neuerung dar, sondern sind lediglich ein riesiger unvorteilhafter Kostenfaktor. Nicht nur lange Schlangen sind zu erwarten, mit einer Abschaffung getrennter Toiletten geht auch besonders für Frauen ein Schutzraum und Rückzugsort verloren. Es gilt, diese durch eine Einführung von Unisextoiletten mindestens sehr unangenehmen Situationen gar nicht erst entstehen zu lassen.</p>",
      "Kein Geld für Unisextoiletten",
    ),
    justifiedText(
      "<p>Derzeit werden die beiden studentischen Senatoren an der FAU, anders als an den meisten anderen bayerischen Universitäten, nur indirekt, nämlich durch den studentischen Konvent, gewählt. Um die Position der studentischen Vertreter gegenüber den anderen Senatsmitgliedern zu stärken und mehr Legitimation und Aufmerksamkeit zu schaffen, fordern wir eine entsprechende Änderung der Grundordnung der FAU, um die Direktwahl der beiden studentischen Senatoren zu ermöglichen.</p>",
      "Direktwahl der studentischen Senatoren",
    ),
    justifiedText(
      "<p>Wir Studenten stellen die bei weitem größte Interessengruppe der FAU dar. Daher ist eine stärkere studentische Repräsentation in den universitären Gremien unverzichtbar. Wir sprechen uns einerseits für die Viertelparität im Senat aus, also für eine Ausweitung des Anteils studentischer Vertreter auf 25% der Senatoren. Andererseits ist es uns ebenso ein Anliegen, dass sich mehr Studenten in der Hochschulpolitik engagieren. Dafür tragen wir unsere Arbeit nach außen, informieren über alle relevanten Themen an der FAU und bieten jedem Studenten die Möglichkeit, sich in unserer Gruppe einzubringen, um somit Hochschulpolitik aktiv zu gestalten.</p>",
      "Studentische Mitbestimmung",
    ),
    justifiedText(
      "<p>Von der Forschungszusammenarbeit bis zur Jobmesse: Für eine innovative Universität ist die Zusammenarbeit mit Unternehmen und anderen Organisationen einfach unverzichtbar! Die FAU profitiert bereits jetzt durch Kooperationen mit Unternehmen und außeruniversitären Forschungseinrichtungen wie dem Max-Planck- oder dem Fraunhofer-Institut. Damit noch mehr wissenschaftliche Erfolge gelingen können, ist ein weiterer Ausbau der Zusammenarbeit mit entsprechenden Organisationen und Unternehmen zu begrüßen.</p>",
      "Zusammenarbeit mit außeruniversitären Einrichtungen",
    ),
    text(
      "<p>Kein Platz dem Extremismus! Die FAU soll ein Ort der Begegnung und des Diskurses für alle Menschen, unabhängig von ihren Ansichten, Lebenseinstellungen, Herkunft, Geschlecht, etc., bleiben. Hochschulgruppen und -vereinigungen mit extremistischen Tendenzen gefährden dies und dürfen daher von der Stuve nicht unterstützt werden. Es ist sich klar gegen jede Form von Extremismus auszusprechen und zur freiheitlich-demokratischen Grundordnung zu bekennen.</p>",
      "Kein Platz für Extremismus",
    ),
    text(
      "<p>Historische Gebäude und moderne Ausstattung stellen keinen Widerspruch zueinander dar. Leider kam es in den letzten Jahren zu einem massiven Sanierungsstau an der FAU. Es kann nicht der Anspruch einer Wissenschaftseinrichtung sein, zwar auf höchstem Niveau forschen und lehren zu wollen, dabei aber massive Makel in der Infrastruktur der Gebäude aufzuweisen. Wir fordern daher auch in dieser Hinsicht den Schritt zu einer modernen und zukunftsfähigen Universität, der man Ihre Innovationsfähigkeit auch von außen ansehen kann.</p>",
      "Moderne statt modernde Uni",
    ),
    text(
      "<p>Die Qualität der Lehre und das Studentenleben an der FAU dürfen nicht unter einer dauerhaften Umstellung auf ausschließlich digitale Formate leiden. Wir fordern ein klares Bekenntnis zur Präsenzlehre, insbesondere bei Seminaren und Tutorien sowie anderen Formaten, die vom direkten Austausch untereinander leben. Denn die FAU muss weiterhin ein Ort der Begegnung bleiben!</p>" +
        "<p>Auf der anderen Seite befürworten wir den Ausbau von digitalen Zusatzangeboten, die den Studenten ein zeitlich noch flexibleres Studium und viele weiteren Vorteile ermöglichen.</p>",
      "Präsenzlehre erhalten und digitale Zusatzangebote ausbauen",
    ),
  ]),
  page("/aktuelles", "Aktuelles und Termine", [
    photos("Mitglieder des RCDS Erlangen", "/erlangen/aktuelles-1.webp"),
    justifiedText(
      "<p>Frei nach dem Motto Party &amp; Politics veranstalten wir sowohl Seminare &amp; Veranstaltungen zur politischen Bildung als auch gesellige Abende, Partys und anderes. Treffen könnt Ihr uns außerdem jeden Dienstag im Semester um 20:00 Uhr in unseren Räumlichkeiten im Adenauerhaus, Neue Straße 34, 91054 Erlangen.</p>",
    ),
    { type: "TextBlock", props: { id: "", heading: landtagTitle, ...landtag } },
    {
      type: "TextBlock",
      props: {
        id: "",
        heading: "Hochschulwahl 2026",
        body:
          "<p>Die Hochschulwahl 2026 ist entschieden – und wir bedanken uns herzlich für euer Vertrauen.</p>" +
          "<p><strong>Unser Ergebnis kann sich sehen lassen:</strong><br>An allen Fakultäten konnten wir unsere Stimmenanteile steigern. Im <strong>Studentischen Konvent</strong> erreichten wir mit <strong>6.895 Stimmen</strong> (<strong>+1.914</strong> gegenüber 2025) unser bestes Ergebnis der letzten Jahre.</p>" +
          "<p>Auch wenn es knapp nicht für einen dritten Sitz im Konvent gereicht hat, ist der Trend eindeutig: Der RCDS an der FAU wächst weiter.</p>" +
          "<p>Ein großes Dankeschön an alle Wählerinnen und Wähler, unsere Kandidatinnen und Kandidaten sowie alle Unterstützerinnen und Unterstützer. Dieser Erfolg ist eine echte Teamleistung!</p>",
        illustration: {
          src: "/erlangen/aktuelles-3.webp",
          alt: "Hochschulwahl 2026 – Danke für eure Unterstützung",
        },
      },
    },
    text(
      "<p>Am <strong>15. Oktober</strong> starten wir gemeinsam ins neue Semester – und das mit einer großen <strong>Pre-Party</strong>! Ab <strong>20:00 Uhr</strong> heizt euch unser hauseigener DJ mit den besten Beats ein und sorgt für die perfekte Stimmung, um das Semester gebührend einzuläuten.</p>" +
        "<p>Natürlich ist auch für Drinks gesorgt: Neben <strong>preiswertem Alkohol</strong> erwarten euch unser <strong>hauseigener Cocktail</strong> sowie <strong>Wodka Bull für nur 2 €</strong> – perfekt, um gemeinsam auf das neue Semester anzustoßen.</p>" +
        "<p>Kommt vorbei, bringt eure Freunde mit und feiert mit uns den Start ins Semester – wir freuen uns auf euch!</p>",
      "PRE PARTY 2026 im Wintersemester",
    ),
    list("reports", "Nachrichten"),
    list("events", "Rückblick"),
  ]),
  page(
    "/berichte-details/landtag",
    landtagTitle,
    [{ type: "TextBlock", props: { id: "", heading: "", ...landtag } }],
    { collection: "reports", backLink: "/aktuelles" },
  ),
  page(
    "/berichte-details/studenten-stellen-sich-hinter-stefan-mueller",
    "Studenten stellen sich hinter Stefan Müller",
    [
      justifiedText(
        "<p>Der RCDS Erlangen e.V. und die Kreisverbände der JU Erlangen und Erlangen-Höchstadt stellen sich hinter den Bundestagsabgeordneten als Kurator der FAU.</p>" +
          "<p>Der RCDS Erlangen bezieht zur Forderung einiger studentischer Gruppen, Stefan Müller den Posten als Kurator der Friedrich-Alexander-Universität Erlangen-Nürnberg abzuerkennen, Stellung.</p>" +
          "<p>So sagt der Vorsitzende, Filip Balzert: „Stefan Müller hat sich als Bundestagsabgeordneter um unsere Universität sehr verdient gemacht und als Kuratoriumsmitglied hervorragende Arbeit geleistet. Zudem hat er die beschämenden Vorgänge vor dem Reichstag ganz deutlich verurteilt; ihn nun in die Nähe von Rechtsextremen zu stellen ist völlig irrwitzig. Wir stehen klar hinter ihm und lehnen die Forderung aus dem Brief einiger weniger Kommilitonen ab!“</p>" +
          "<p>Auch die Kreisverbände der Jungen Union schließen sich dem an. So der JU-Vorsitzende aus Erlangen-Höchstadt, Max Stopfer: „Anderslautenden Meinungen gleich mit der Nazi-Keule zu begegnen und Sanktionen wegen einzelner Tweets einzufordern, bestätigt das beliebte Vorurteil Rechter einer angeblichen Einschränkung des Sagbaren. Linke Gruppierungen gießen damit nur Öl ins Feuer von Rechtsextremen, AfDlern und Verschwörungstheoretikern.“ Die JU-Vorsitzende aus Erlangen, Sophia Schenkel, stellt sich ebenfalls hinter Müller: „Wir stehen absolut hinter der Kernaussage unseres Bundestagsabgeordneten. Der Reichstag ist DAS Symbol für unsere Demokratie und insbesondere er muss daher von der alleinigen Inanspruchnahme irgendwelcher politischer Gruppierung geschützt werden. An einem solchen Ort haben überhaupt keine Fahnen oder Symbole von politischen Richtungen oder Organisation etwas zu suchen. Wie man in einer solchen Aussage ein demokratiefeindliches Verhalten erkennen kann, ist uns ein Rätsel.“</p>",
      ),
      downloads([
        [
          "Pressemitteilung zu Stefan Müller",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_erlangen/Pressemitteilungen/Pressemitteilung_Studenten_stellen_sich_hinter_Stefan_Mueller.pdf",
        ],
      ]),
    ],
    {
      collection: "reports",
      date: "2021-02-11",
      byline: "von Hochschulgruppe | RCDS Erlangen",
      backLink: "/aktuelles",
    },
  ),
  page(
    "/aktuelles/events-details/rcds-am-berg-2019",
    "RCDS am Berg 2019",
    [
      {
        type: "TextBlock",
        props: {
          id: "",
          heading: "",
          body:
            "<p>Der Berg und der RCDS - eine Beziehung, die jedes Jahr aufs Neue zelebriert wird.</p>" +
            "<p>Seid auch dieses Jahr dabei: Ab 14 Uhr im Adenauer-Haus, bei Brezen &amp; Bier, gibt es eine Diskussionsrunde mit unserem ehemaligen Landesvorsitzenden Dr. Kurt Höller und ab 16 Uhr geht es ab auf den Berg in den Hofbräu-Keller. Wer um 23 Uhr noch fit genug ist, kann sich selbstverständlich mit auf den Weg in einen der zahlreichen Erlanger Clubs machen.</p>" +
            "<p>Aufgrund des begrenzten Platzangebotes wird eine schnelle Anmeldung empfohlen (Windhundprinzip). Jeder Teilnehmer ist zur Abnahme von zwei Biermarken verpflichtet.</p>" +
            "<p>Wir freuen uns auf einen unvergesslichen Berg-Besuch mit Euch!</p>",
          illustration: {
            src: "/erlangen/rcds-am-berg-2019-1.webp",
            alt: "Gruppenfoto vom RCDS am Berg 2018",
          },
          justify: true,
        },
      },
      downloads([
        [
          "Berg 2019 - Einladung.pdf",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_erlangen/Veranstaltungen/Berg%202019%20-%20Einladung.pdf",
        ],
      ]),
    ],
    {
      date: "2019-06-15",
      location: "Adenauer Haus, Neue Straße 34, 91054 Erlangen",
      collection: "events",
      backLink: "/aktuelles",
      time: "14:00",
    },
  ),
  page(
    "/berichte-details/rcds-erlangen-begruesst-entscheidung-der-fau-fuer-digitale-hochschulwahlen-und-bedauert-haltung-des-studentischen-konvents",
    "RCDS Erlangen begrüßt Entscheidung der FAU für digitale Hochschulwahlen und bedauert Haltung des studentischen Konvents",
    [
      justifiedText(
        "<p>Auf der Sitzung des Senats der FAU Erlangen-Nürnberg am 10. Februar wurde eine neue Wahlordnung verabschiedet. Die Wahl des studentischen Konvents wird 2021 somit sehr wahrscheinlich erstmals in der Geschichte der FAU digital stattfinden.</p>" +
          "<p>Der RCDS Erlangen e.V. begrüßt die Entscheidung des Senats ausdrücklich. Der Vorsitzende Filip Balzert lobt: „Die FAU hat hier, nachdem bereits im vergangenen Jahr durch die kostspielige, aber sehr begrüßenswerte automatische Versendung der Briefwahlunterlagen die Wahlbeteiligung bei den Studenten erfolgreich von 10,98 % auf 16,51 % erhöht werden konnte, erneut ein gutes Händchen und den Willen zur Förderung der demokratischen Partizipation der Studenten gezeigt.“ Im Gegensatz zur FAU haben nicht alle bayerischen Universitäten im Jahr 2020 die Briefwahlunterlagen automatisch versandt, sondern diese oft nur nach Beantragung den Studenten geschickt. An allen entsprechenden Universitäten hatte dieses Verfahren ein deutliches Absinken der Wahlbeteiligung zur Folge, was die Richtigkeit der Herangehensweise der FAU bestätigt. Die stellvertretende Vorsitzende des RCDS Erlangen e.V., Kirsten Otte, ergänzt: „Es ist bedauerlich, dass die Mehrheit des studentischen Konvents noch am 29.01. sowie am 09.02. in zwei Beschlüssen digitale Hochschulwahlen an der FAU für das Jahr 2021 ablehnte. Man hätte hier zeigen können, dass einem ernsthaft an einer Steigerung der viel zu geringen Wahlbeteiligung und somit an einer Stärkung der demokratischen Legitimation der studentischen Vertreter gelegen ist.“ Aus Beispielen in anderen Bundesländern lässt sich ableiten, dass digitale Hochschulwahlen durch den deutlich geringeren Aufwand für die Studenten eine erheblich höhere Wahlbeteiligung ermöglichen. Die Rechtssicherheit und die Gewährleistung der Wahlrechtsgrundsätze werden inzwischen durch diverse Dienstleister sichergestellt. Die FAU hat somit im Rahmen ihrer rechtlichen Möglichkeiten die genau richtige Entscheidung in schweren Pandemiezeiten getroffen.</p>",
      ),
      downloads([
        [
          "Pressemitteilung zu digitalen Hochschulwahlen an der FAU",
          "https://www.rcds-bayern.de/files/user_upload/user_folder_hochschulgruppen/hochschulgruppe_erlangen/Pressemitteilungen/PM_RCDS_Digitale_Hochschulwahlen_an_FAU.pdf",
        ],
      ]),
    ],
    {
      collection: "reports",
      date: "2021-02-11",
      byline: "von Hochschulgruppe | RCDS Erlangen",
      backLink: "/aktuelles",
    },
  ),
];
