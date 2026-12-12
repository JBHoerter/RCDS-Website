import type { SiteId } from "./domains";
import type { navigation } from "./snapshot";

interface Chapter {
  label: string;
  association?: string;
  register?: string;
  representative?: string;
  university: string;
  intro: string;
  social: string[];
  address: string[];
  email: string;
  tabs: Parameters<typeof navigation>[1];
}
export const chapters: Record<SiteId, Chapter> = {
  bayern: {
    label: "Bayern",
    association: "RCDS in Bayern e.V.",
    register: "Amtsgericht München, VR 11755",
    representative: "Andreas Weber",
    university: "Landesverband",
    intro:
      "An zwölf Hochschulstandorten vertreten wir die Interessen der Studierenden. Im Ring Christlich-Demokratischer Studenten in Bayern e.V. arbeiten rund 2.000 Mitglieder an besseren Bedingungen für Studium und Lehre.",
    address: ["Mies-van-der-Rohe-Straße 1", "80807 München"],
    email: "info@rcds-bayern.de",
    tabs: [
      ["Über den RCDS", "/themen", [["Geschichte", "/geschichte-des-rcds"]]],
      [
        "Verband",
        "/landesvorstand",
        [
          ["Landesausschuss", "/verband/landesausschuss"],
          ["Politischer Beirat", "/politischer-beirat"],
          ["Hochschulgruppen", "/hochschulgruppen"],
          ["Freunde und Förderer", "/freunde-und-f"],
          ["RCDS Bundesverband", "https://www.rcds.de/"],
        ],
      ],
      ["Termine", "/termine"],
      ["Presse", "/presse"],
      ["Kontakt", "/kontakt"],
      ["Werde Mitglied", "/werde-mitglied"],
    ],
    social: [
      '<a href="https://www.facebook.com/rcdsbayern">Facebook</a>',
      '<a href="https://www.instagram.com/rcdsbayern/">Instagram</a>',
    ],
  },
  augsburg: {
    label: "Augsburg",
    association: "Ring Christlich-Demokratischer-Studenten Augsburg e.V.",
    register: "Amtsgericht Augsburg",
    university: "Universität Augsburg",
    intro:
      "Am ersten Dienstag im Monat treffen wir uns um 19 Uhr zum Stammtisch. Komm vorbei und erzähl uns, was du an der Uni ändern möchtest. Wir nehmen deine Anliegen mit in den studentischen Konvent.",
    address: ["Heilig-Kreuz-Straße 24", "86152 Augsburg"],
    email: "info@rcds-augsburg.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Wir über uns", "/wir-ueber-uns"],
      ["Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.facebook.com/RCDS.Augsburg/">Facebook</a>',
      '<a href="https://www.instagram.com/rcds_augsburg/">Instagram</a>',
    ],
  },
  bamberg: {
    label: "Bamberg",
    association: "RCDS Bamberg e.V.",
    register: "Amtsgericht Bamberg",
    representative: "Lea Pralle",
    university: "Otto-Friedrich-Universität Bamberg",
    intro:
      "Was beschäftigt dich an der Uni Bamberg? Wir bringen Anträge ins Studierendenparlament ein und laden zu Gesprächen mit Menschen aus Politik, Wirtschaft und Gesellschaft ein.",
    address: ["Feldkirchenstraße 21", "96052 Bamberg"],
    email: "kontakt@rcds-bamberg.de",
    tabs: [
      ["Termine", "/termine"],
      ["Vorstand", "/unser-vorstand"],
      ["Hochschulwahl", "/hochschulwahl"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.instagram.com/rcdsbamberg/">Instagram</a>',
      '<a href="https://www.facebook.com/rcds.bamberg/">Facebook</a>',
    ],
  },
  bayreuth: {
    label: "Bayreuth",
    register: "Amtsgericht Bayreuth, VR 282",
    university: "Universität Bayreuth",
    intro:
      "An der Universität Bayreuth verbinden wir politische Bildung mit dem Einsatz für freie Forschung, offene Debatten und faire Prüfungen. Bei unseren Hochschulabenden kannst du die Gruppe kennenlernen.",
    address: [
      "c/o Daria Rauschelbach",
      "Eduard-Bayerlein-Str. 5",
      "95445 Bayreuth",
    ],
    email: "info@rcds-bayreuth.de",
    tabs: [
      [
        "Köpfe",
        "/das-sind-wir",
        [
          ["Über uns", "/wir-ueber-uns/ueber-den-rcds"],
          ["Vorstand", "/wir-ueber-uns/vorstand"],
          ["Politischer Beirat", "/politischer-beirat"],
          ["Mandatsträger", "/wir-ueber-uns/mandatstraeger-404"],
          ["Land und Bund", "/das-sind-wir/land-und-bund"],
        ],
      ],
      ["Hochschulwahl", "/hochschulwahl"],
      [
        "Aktuell",
        "/veroeffentlichungen",
        [
          ["Presse", "/presse"],
          ["#tiefergehen", "/veroeffentlichungen/tiefergehen"],
        ],
      ],
      [
        "Sei dabei",
        "/mitmachen",
        [["Mitgliedsformular", "/mitmachen/mitgliedsformular"]],
      ],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.facebook.com/rcdsbayreuth">Facebook</a>',
      '<a href="https://www.instagram.com/rcdsbayreuth/">Instagram</a>',
    ],
  },
  eichstaett: {
    label: "Eichstätt",
    association: "RCDS Eichstätt e.V.",
    register: "Amtsgericht Ingolstadt, VR 1049",
    university: "Katholische Universität Eichstätt-Ingolstadt",
    intro:
      "Zwischen Altmühltal und Willibaldsburg vertreten wir Studierende an der Katholischen Universität Eichstätt-Ingolstadt. Du möchtest dich für die Freiheit von Forschung und Lehre einsetzen? Lern uns beim Stammtisch kennen.",
    address: ["Marktplatz 22", "85072 Eichstätt"],
    email: "kontakt.rcds.eichstaett@gmail.com",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Unsere Werte", "/wir-ueber-uns"],
      ["Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.instagram.com/rcds_eichstaett/">Instagram</a>',
      '<a href="https://de-de.facebook.com/rcdseichstaett/">Facebook</a>',
    ],
  },
  erlangen: {
    label: "Erlangen",
    association: "RCDS Erlangen e.V.",
    register: "Amtsgericht Fürth, VR 20061",
    university: "Friedrich-Alexander-Universität Erlangen-Nürnberg",
    intro:
      "Dienstags um 20 Uhr treffen wir uns im Semester im Adenauer-Haus in der Neuen Straße 34. Dort planen wir Seminare, reden über die FAU und verabreden uns zum nächsten Hochschulabend.",
    address: ["Adenauer-Haus", "Neue Straße 34", "91054 Erlangen"],
    email: "info@rcds-erlangen.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Geschichte", "/geschichte"],
      ["Themen", "/themen"],
      ["Vorstand", "/vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.facebook.com/rcdserlangen">Facebook</a>',
      '<a href="https://www.instagram.com/rcdserlangen/">Instagram</a>',
    ],
  },
  hfp: {
    label: "HfP München",
    university: "Hochschule für Politik München",
    intro:
      "Du studierst an der Hochschule für Politik München? Ob du dich politisch engagieren möchtest oder Tipps für den Studienstart suchst, schreib uns. Wir bringen dich mit anderen Studierenden der HfP in Kontakt.",
    address: ["Richard-Wagner-Str. 1", "80333 München"],
    email: "info@rcds-hfp.de",
    tabs: [
      ["Startseite", "/"],
      ["Kontakt", "/kontakt"],
      ["RCDS Bayern", "https://rcds-bayern.de/"],
    ],
    social: [],
  },
  lmu: {
    label: "LMU München",
    association: "RCDS an der LMU e.V.",
    register: "Amtsgericht München",
    university: "Ludwig-Maximilians-Universität München",
    intro:
      "Von der Betriebswirtschaft bis zur Medizin treten unsere Mitglieder bei den Fachschaftswahlen an. Bei Vorträgen und gemeinsamen Abenden treffen sich Studierende und Promovierende aus der ganzen LMU.",
    address: ["Mies-van-der-Rohe-Straße 1", "80807 München"],
    email: "info@rcds-lmu.de",
    tabs: [
      ["Werde Mitglied", "/mitglied-werden"],
      ["Vorstand", "/unser-vorstand"],
      [
        "Hochschulwahl 2026",
        "/hochschulwahl",
        [
          ["Kandidaten", "/hochschulwahl/liste-jura"],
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
          [
            "Volkswirtschaft",
            "/hochschulwahl/liste-jura/liste-volkswirtschaft",
          ],
          ["Wahlprogramm", "/hochschulwahl/wahlprogramm"],
        ],
      ],
      ["Presse", "/wir-ueber-uns"],
      ["Kontakt", "/kontakt"],
    ],
    social: ['<a href="https://www.instagram.com/rcds.lmu/">Instagram</a>'],
  },
  tum: {
    label: "TU München",
    association: "RCDS TU München e.V.",
    register: "Amtsgericht München, VR 10227",
    representative: "Konstantin Berghausen",
    university: "Technische Universität München",
    intro:
      "Von der Innenstadt bis Garching setzen wir uns für planbare Prüfungen, gute Lehre und mehr Platz zum Lernen ein. Bei unseren Stammtischen kommen Studierende aus den verschiedenen Schools der TUM zusammen.",
    address: [
      "c/o Konstantin Berghausen",
      "Mies-van-der-Rohe-Straße 1",
      "80807 München",
    ],
    email: "kontakt@rcds-tum.de",
    tabs: [
      [
        "Hochschulwahl 2026",
        "/hochschulwahl",
        [
          ["Essensversorgung", "/hochschulwahl/essensversorgung"],
          ["Campus Garching", "/hochschulwahl/ausbau-campus-garching"],
          ["Digitalisierung", "/hochschulwahl/digitalisierung"],
          ["Studienbedingungen", "/hochschulwahl/studienbedingungen"],
        ],
      ],
      [
        "Themen",
        "/themen",
        [
          ["Dokumente", "/dokumente"],
          ["Veranstaltungsarchiv", "/aktuelles"],
        ],
      ],
      ["Vorstand", "/vorstand"],
      ["Mitglied werden", "https://forms.gle/46GW7niSqM8zr4U99"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.facebook.com/RCDSTUM/">Facebook</a>',
      '<a href="https://www.instagram.com/rcds.tum/">Instagram</a>',
    ],
  },
  nuernberg: {
    label: "Nürnberg",
    association:
      "Ring Christlich-Demokratischer Studenten, Hochschulgruppe Nürnberg e.V.",
    register: "Amtsgericht Nürnberg, VR 1266",
    university: "FAU · Wirtschafts- und Sozialwissenschaften",
    intro:
      "An der WiSo der FAU organisieren wir Infoabende für Erstsemester, Kneipentouren und Veranstaltungen zum Semesterstart. Bei den Hochschulwahlen treten wir mit eigenen Kandidaten an.",
    address: ["Lange Gasse 20", "Raum 2.228", "90403 Nürnberg"],
    email: "info@rcds-nuernberg.de",
    tabs: [
      [
        "Wir über uns",
        "/wir-ueber-uns",
        [["Beerpong-Turnier", "/aktuelles/aktuelles-details/beerpong-regeln"]],
      ],
      ["Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.facebook.com/rcdsnuernberg/">Facebook</a>',
      '<a href="https://www.instagram.com/rcdsnuernberg/">Instagram</a>',
    ],
  },
  passau: {
    label: "Passau",
    association:
      "Ring Christlich-Demokratischer Studenten an der Universität Passau e.V.",
    register: "Amtsgericht Passau, VR 976",
    representative: "Maximilian Becker",
    university: "Universität Passau",
    intro:
      "Seit der Gründung der Universität engagieren sich Studierende beim RCDS Passau. Wir vertreten euch in den Hochschulgremien, im Landesverband und auf Bundesebene. Im Dezember treffen wir uns zum Winterball auf der Donau.",
    address: ["Innstraße 39", "94032 Passau"],
    email: "info@rcds-passau.de",
    tabs: [
      ["Wir über uns", "/wir-ueber-uns"],
      ["Winterball", "/winterball"],
      [
        "Köpfe",
        "/koepfe",
        [
          ["Vorstand", "/koepfe/vorstand"],
          ["Mandatsträger", "/koepfe/mandatstraeger"],
          ["Verbandsarbeit", "/koepfe/verbandsarbeit"],
        ],
      ],
      ["Dokumente", "/dokumente"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.facebook.com/RCDSPassau">Facebook</a>',
      '<a href="https://www.instagram.com/rcdspassau">Instagram</a>',
    ],
  },
  regensburg: {
    label: "Regensburg",
    association:
      "Ring christlich-demokratischer Studenten an der Universität Regensburg e.V.",
    register: "Amtsgericht Regensburg, VR 76",
    university: "Universität Regensburg",
    intro:
      "Einmal im Monat laden wir Studierende in Regensburg zum Stammtisch ein. Wer sich für die Arbeit im Konvent interessiert oder selbst eine Veranstaltung planen will, kann uns dort kennenlernen.",
    address: ["c/o Leonie Kaßeckert", "Höhenweg 3", "95688 Friedenfels"],
    email: "info@rcds-regensburg.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      [
        "Wir über uns",
        "/wir",
        [
          ["Geschichte", "/geschichte"],
          ["Veranstaltungen", "/veranstaltung"],
          ["Arbeit an der Uni", "/organisation"],
        ],
      ],
      ["Hochschulpolitik", "/hochschulpolitik"],
      ["Vorstand", "/unser-vorstand"],
      [
        "Mitmachen",
        "/mitmachen/wie-kannst-du-dich-engagieren",
        [["Mitglied werden", "/mitmachen/mitglied-werden"]],
      ],
    ],
    social: [
      '<a href="https://www.facebook.com/RCDSRegensburg/">Facebook</a>',
      '<a href="https://www.instagram.com/rcds.uni.regensburg/">Instagram</a>',
    ],
  },
  wuerzburg: {
    label: "Würzburg",
    association: "RCDS Würzburg e.V.",
    representative: "Fabian Kotschenreuther",
    university: "Julius-Maximilians-Universität Würzburg",
    intro:
      "Wir treten bei der Wahl zum studentischen Parlament der JMU an. Bei uns kannst du mitentscheiden, welche Themen wir aus deinem Hochschulalltag in die Gremien tragen.",
    address: [
      "c/o Fabian Kotschenreuther",
      "Steinachstr. 3b",
      "97082 Würzburg",
    ],
    email: "info@rcds-wuerzburg.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Wir über uns", "/wir-ueber-uns"],
      ["Vorstand", "/unser-vorstand"],
      ["Hochschulpolitik", "/hochschulwahl"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      '<a href="https://www.instagram.com/rcdswuerzburg/">Instagram</a>',
    ],
  },
};
