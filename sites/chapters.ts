import type { ExternalLink } from "@rcds/contracts";
import type { SiteId } from "./domains";
import type { navigation } from "./snapshot";

interface Chapter {
  label: string;
  association?: string;
  register?: string;
  representative?: string;
  university: string;
  logoRatio: number;
  social: ExternalLink[];
  address: string[];
  email: string;
  tabs: Parameters<typeof navigation>[1];
}
export const chapters: Record<SiteId, Chapter> = {
  bayern: {
    logoRatio: 211.32 / 129.6,
    label: "Bayern",
    association: "RCDS in Bayern e.V.",
    register: "Amtsgericht München, VR 11755",
    representative: "Andreas Weber",
    university: "Landesverband",
    address: ["Mies-van-der-Rohe-Straße 1", "80807 München"],
    email: "info@rcds-bayern.de",
    tabs: [
      [
        "Über den RCDS",
        "/themen",
        [
          ["Themen", "/themen"],
          ["Geschichte", "/geschichte-des-rcds"],
        ],
      ],
      [
        "Verband",
        "/landesvorstand",
        [
          ["Landesvorstand", "/landesvorstand"],
          ["Landesausschuss", "/verband/landesausschuss"],
          ["Politischer Beirat", "/politischer-beirat"],
          ["Hochschulgruppen", "/hochschulgruppen"],
          ["Freunde und Förderer", "/freunde-und-f"],
        ],
      ],
      ["Termine", "/termine"],
      ["Presse", "/presse"],
      ["Kontakt", "/kontakt"],
      ["Werde Mitglied", "/werde-mitglied"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/rcdsbayern/" },
      { label: "Instagram", url: "https://www.instagram.com/rcdsbayern/" },
      { label: "Twitter", url: "https://www.twitter.com/RCDSBayern/" },
    ],
  },
  augsburg: {
    logoRatio: 230.351 / 131.151,
    label: "Augsburg",
    association: "Ring Christlich-Demokratischer-Studenten Augsburg e.V.",
    register: "Amtsgericht Augsburg",
    university: "Universität Augsburg",
    address: ["Heilig-Kreuz-Straße 24", "86152 Augsburg"],
    email: "info@rcds-augsburg.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Wir über uns", "/wir-ueber-uns"],
      ["Unser Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/RCDS.Augsburg/" },
      { label: "Instagram", url: "https://www.instagram.com/rcds_augsburg/" },
    ],
  },
  bamberg: {
    logoRatio: 215.954 / 131.151,
    label: "Bamberg",
    association: "RCDS Bamberg e.V.",
    register: "Amtsgericht Bamberg",
    representative: "Lea Pralle",
    university: "Otto-Friedrich-Universität Bamberg",
    address: ["Feldkirchenstraße 21", "96052 Bamberg"],
    email: "kontakt@rcds-bamberg.de",
    tabs: [
      ["Termine", "/termine"],
      ["Unser Vorstand", "/unser-vorstand"],
      ["Hochschulwahl", "/hochschulwahl"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      { label: "Facebook", url: "https://de-de.facebook.com/rcds.bamberg/" },
      {
        label: "Instagram",
        url: "https://www.instagram.com/rcds_bamberg_official/",
      },
    ],
  },
  bayreuth: {
    logoRatio: 223.171 / 131.151,
    label: "Bayreuth",
    register: "Amtsgericht Bayreuth, VR 282",
    university: "Universität Bayreuth",
    address: [
      "c/o Daria Rauschelbach",
      "Eduard-Bayerlein-Str. 5",
      "95445 Bayreuth",
    ],
    email: "info@rcds-bayreuth.de",
    tabs: [
      ["Köpfe", "/das-sind-wir"],
      ["Hochschulwahl", "/hochschulwahl"],
      [
        "Aktuell",
        "/veroeffentlichungen",
        [["#tiefergehen", "/veroeffentlichungen/tiefergehen"]],
      ],
      ["Sei dabei", "/mitmachen"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/rcdsbayreuth/" },
      { label: "Instagram", url: "https://www.instagram.com/rcdsbayreuth/" },
    ],
  },
  eichstaett: {
    logoRatio: 226.003 / 131.151,
    label: "Eichstätt",
    association: "RCDS Eichstätt e.V.",
    register: "Amtsgericht Ingolstadt, VR 1049",
    university: "Katholische Universität Eichstätt-Ingolstadt",
    address: ["Marktplatz 22", "85072 Eichstätt"],
    email: "kontakt.rcds.eichstaett@gmail.com",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Unsere Werte", "/wir-ueber-uns"],
      ["Unser Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/rcdseichstaett/" },
      { label: "Instagram", url: "https://www.instagram.com/rcds_eichstaett/" },
    ],
  },
  erlangen: {
    logoRatio: 230.139 / 131.151,
    label: "Erlangen",
    association: "RCDS Erlangen e.V.",
    register: "Amtsgericht Fürth, VR 20061",
    university: "Friedrich-Alexander-Universität Erlangen-Nürnberg",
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
      { label: "Facebook", url: "https://www.facebook.com/rcdserlangen" },
      { label: "Instagram", url: "https://www.instagram.com/rcdserlangen/" },
    ],
  },
  hfp: {
    logoRatio: 262.073 / 131.151,
    label: "HfP München",
    university: "Hochschule für Politik München",
    address: ["Richard-Wagner-Str. 1", "80333 München"],
    email: "info@rcds-hfp.de",
    tabs: [],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/rcdshfpmuenchen/" },
      { label: "Instagram", url: "https://www.instagram.com/rcds_hfp/" },
    ],
  },
  lmu: {
    logoRatio: 271.269 / 131.151,
    label: "LMU München",
    association: "RCDS an der LMU e.V.",
    register: "Amtsgericht München",
    university: "Ludwig-Maximilians-Universität München",
    address: ["Mies-van-der-Rohe-Straße 1", "80807 München"],
    email: "info@rcds-lmu.de",
    tabs: [
      ["Werde Mitglied", "/mitglied-werden"],
      ["Vorstand", "/unser-vorstand"],
      [
        "Hochschulwahl 2026",
        "/hochschulwahl",
        [
          ["Unsere Kandidaten", "/hochschulwahl/liste-jura"],
          ["Wahlprogramm", "/hochschulwahl/wahlprogramm"],
        ],
      ],
      ["Presse", "/wir-ueber-uns"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/RCDS.LMU/" },
      { label: "Instagram", url: "https://www.instagram.com/rcds.lmu/" },
    ],
  },
  tum: {
    logoRatio: 252.69 / 131.151,
    label: "TU München",
    association: "RCDS TU München e.V.",
    register: "Amtsgericht München, VR 10227",
    representative: "Konstantin Berghausen",
    university: "Technische Universität München",
    address: [
      "c/o Konstantin Berghausen",
      "Mies-van-der-Rohe-Straße 1",
      "80807 München",
    ],
    email: "kontakt@rcds-tum.de",
    tabs: [
      ["Hochschulwahl 2026", "/hochschulwahl"],
      ["Themen", "/themen"],
      ["Vorstand", "/vorstand"],
      ["Mitglied werden", "https://forms.gle/46GW7niSqM8zr4U99"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/RCDSTUM/" },
      { label: "Instagram", url: "https://www.instagram.com/rcds.tum/" },
    ],
  },
  nuernberg: {
    logoRatio: 233.341 / 131.151,
    label: "Nürnberg",
    association:
      "Ring Christlich-Demokratischer Studenten, Hochschulgruppe Nürnberg e.V.",
    register: "Amtsgericht Nürnberg, VR 1266",
    university: "FAU · Wirtschafts- und Sozialwissenschaften",
    address: ["Lange Gasse 20", "Raum 2.228", "90403 Nürnberg"],
    email: "info@rcds-nuernberg.de",
    tabs: [
      ["Wir über uns", "/wir-ueber-uns"],
      ["Unser Vorstand", "/unser-vorstand"],
      ["Kontakt", "/kontakt"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/rcdsnuernberg/" },
      { label: "Instagram", url: "https://www.instagram.com/rcdsnuernberg/" },
    ],
  },
  passau: {
    logoRatio: 211.873 / 131.151,
    label: "Passau",
    association:
      "Ring Christlich-Demokratischer Studenten an der Universität Passau e.V.",
    register: "Amtsgericht Passau, VR 976",
    representative: "Maximilian Becker",
    university: "Universität Passau",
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
      { label: "Facebook", url: "https://www.facebook.com/RCDSPassau/" },
      { label: "Instagram", url: "https://www.instagram.com/RCDSPassau/" },
    ],
  },
  regensburg: {
    logoRatio: 262.269 / 131.151,
    label: "Regensburg",
    association:
      "Ring christlich-demokratischer Studenten an der Universität Regensburg e.V.",
    register: "Amtsgericht Regensburg, VR 76",
    university: "Universität Regensburg",
    address: ["c/o Leonie Kaßeckert", "Höhenweg 3", "95688 Friedenfels"],
    email: "info@rcds-regensburg.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      [
        "Wir über uns",
        "/wir",
        [
          ["Wer wir sind", "/wir"],
          ["Unsere Geschichte", "/geschichte"],
          ["Unsere Veranstaltungen", "/veranstaltung"],
          ["Was machen wir an der Uni?", "/organisation"],
        ],
      ],
      ["Hochschulpolitik", "/hochschulpolitik"],
      ["Vorstand", "/unser-vorstand"],
      [
        "Mitmachen!",
        "/mitmachen/wie-kannst-du-dich-engagieren",
        [
          [
            "Wie kannst du dich engagieren?",
            "/mitmachen/wie-kannst-du-dich-engagieren",
          ],
          ["Mitglied werden!", "/mitmachen/mitglied-werden"],
        ],
      ],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/RCDSRegensburg/" },
      { label: "Instagram", url: "https://www.instagram.com/rcds.regensburg/" },
    ],
  },
  wuerzburg: {
    logoRatio: 232.411 / 131.151,
    label: "Würzburg",
    association: "RCDS Würzburg e.V.",
    representative: "Fabian Kotschenreuther",
    university: "Julius-Maximilians-Universität Würzburg",
    address: [
      "c/o Fabian Kotschenreuther",
      "Steinachstr. 3b",
      "97082 Würzburg",
    ],
    email: "info@rcds-wuerzburg.de",
    tabs: [
      ["Aktuelles", "/aktuelles"],
      ["Über uns", "/wir-ueber-uns"],
      ["Vorstand", "/unser-vorstand"],
      ["Hochschulpolitik", "/hochschulwahl"],
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/rcdswue/" },
      { label: "Instagram", url: "https://www.instagram.com/rcdswuerzburg/" },
    ],
  },
};
