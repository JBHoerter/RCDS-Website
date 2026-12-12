import type { DemoPageData, NavigationData } from "@rcds/components";
import type { PageSnapshot, SiteBranding, SiteSnapshot } from "@rcds/contracts";

const sampleImages = [
  { label: "Innenhof der Universität", src: "/cards/campus.webp" },
  { label: "Vortrag im Hörsaal", src: "/cards/lecture.webp" },
  { label: "Reichstag in Berlin", src: "/cards/berlin.webp" },
];

const bayernBranding: SiteBranding = {
  logo: {
    src: "/branding/rcds-bayern.svg",
    alt: "RCDS Bayern",
    aspectRatio: 1.6306,
    barStart: 0.7022,
    wordmarkX: 0.8694,
  },
  colors: { primary: "#3060aa", secondary: "#86bbe6" },
};

function page(
  pathname: `/${string}`,
  title: string,
  id: string,
  heading: string,
  text: string,
): PageSnapshot<DemoPageData> {
  return {
    pathname,
    title,
    content: {
      root: { props: {} },
      content: [{ type: "TextBlock", props: { id, heading, text } }],
    },
  };
}

type NavLink = readonly [label: string, href: string];

function navigation(
  siteId: string,
  tabs: readonly (readonly [...NavLink, items?: readonly NavLink[]])[],
): NavigationData {
  return {
    root: {
      props: {
        tabs: tabs.map(([label, href, items = []], index) => {
          const id = `${siteId}-tab-${index + 1}`;
          return {
            type: "NavTab",
            props: {
              id,
              label,
              href,
              items: items.map(([label, href], item) => ({
                type: "NavDropdownItem",
                props: { id: `${id}-item-${item + 1}`, label, href },
              })),
            },
          };
        }),
      },
    },
    content: [],
  };
}

export const fixtureSites: readonly SiteSnapshot<
  DemoPageData,
  NavigationData
>[] = [
  {
    schemaVersion: 1,
    site: {
      id: "bayern",
      name: "Beispiel: Landesverband",
      language: "de",
      branding: bayernBranding,
      images: sampleImages,
      externalLinks: [
        { label: "RCDS Bundesverband", url: "https://www.rcds.de/" },
      ],
      footer: {
        wordmark: { name: "RCDS", chapter: "BAYERN" },
        addressLines: ["Mies-van-der-Rohe-Straße 1", "80807 München"],
        phone: { label: "089 / 1243 - 280", number: "+49891243280" },
        fax: "089 / 1243 - 269",
        email: "info@rcds-bayern.de",
      },
    },
    pages: [
      page(
        "/",
        "Entwicklungsbeispiel Bayern",
        "bayern-text",
        "Demo für den Landesverband",
        "Dieser Text stammt aus den lokalen Beispieldaten\nfür Bayern.",
      ),
      page(
        "/ueber-den-rcds",
        "Über den RCDS",
        "bayern-about-text",
        "Über den RCDS",
        "Beispielseite für die Navigation.",
      ),
      {
        pathname: "/verband",
        title: "Verband",
        content: {
          root: { props: {} },
          content: [
            {
              type: "LinkCards",
              props: {
                id: "bayern-association-cards",
                cards: [
                  {
                    title: "Über den RCDS",
                    description: "Lerne unseren Landesverband kennen.",
                    image: "/cards/campus.webp",
                    alt: "Studierende im Innenhof einer Universität",
                    action: "Mehr erfahren",
                    href: "/ueber-den-rcds",
                  },
                  {
                    title: "Veranstaltungen",
                    description: "Hier findest du unsere nächsten Termine.",
                    image: "/cards/lecture.webp",
                    alt: "Vortrag in einem Hörsaal",
                    action: "Zu den Terminen",
                    href: "/termine",
                  },
                  {
                    title: "Bundesverband",
                    description:
                      "Entdecke die Arbeit des RCDS auf Bundesebene.",
                    image: "/cards/berlin.webp",
                    alt: "Reichstagsgebäude in Berlin",
                    action: "Zum Bundesverband",
                    href: "https://www.rcds.de/",
                  },
                ],
              },
            },
          ],
        },
      },
      page(
        "/verband/landesvorstand",
        "Landesvorstand",
        "bayern-board-text",
        "Landesvorstand",
        "Beispielseite für die Dropdown-Navigation.",
      ),
      page(
        "/verband/hochschulgruppen",
        "Hochschulgruppen",
        "bayern-groups-text",
        "Hochschulgruppen",
        "Beispielseite für die Dropdown-Navigation.",
      ),
      page(
        "/termine",
        "Termine",
        "bayern-events-text",
        "Termine",
        "Beispielseite für die Navigation.",
      ),
      page(
        "/presse",
        "Presse",
        "bayern-press-text",
        "Presse",
        "Beispielseite für die Navigation.",
      ),
      page(
        "/kontakt",
        "Kontakt",
        "bayern-contact-text",
        "Kontakt",
        "Beispielseite für die Navigation.",
      ),
      page(
        "/mitglied-werden",
        "Werde Mitglied",
        "bayern-join-text",
        "Werde Mitglied",
        "Beispielseite für die Navigation.",
      ),
    ],
    navigation: navigation("bayern", [
      ["Über den RCDS", "/ueber-den-rcds"],
      [
        "Verband",
        "/verband",
        [
          ["Landesvorstand", "/verband/landesvorstand"],
          ["Hochschulgruppen", "/verband/hochschulgruppen"],
          ["RCDS Bundesverband", "https://www.rcds.de/"],
        ],
      ],
      ["Termine", "/termine"],
      ["Presse", "/presse"],
      ["Kontakt", "/kontakt"],
      ["Werde Mitglied", "/mitglied-werden"],
    ]),
  },
  {
    schemaVersion: 1,
    site: {
      id: "tum",
      name: "Beispiel: Hochschulgruppe TUM",
      language: "de",
      // Development placeholder until the group has its own branding.
      branding: bayernBranding,
      images: sampleImages,
      externalLinks: [
        { label: "RCDS Bayern", url: "https://www.rcds-bayern.de/" },
        { label: "TUM", url: "https://www.tum.de/" },
      ],
      footer: {
        wordmark: { name: "RCDS", chapter: "TUM" },
        addressLines: ["Musterstraße 1 (Beispieladresse)", "00000 Musterstadt"],
        email: "kontakt@example.invalid",
      },
    },
    pages: [
      page(
        "/",
        "Entwicklungsbeispiel TUM",
        "tum-text",
        "Demo für die Hochschulgruppe TUM",
        "Dieser Text stammt aus den lokalen Beispieldaten\nfür TUM.",
      ),
      page(
        "/team",
        "Team",
        "tum-team-text",
        "Team",
        "Beispielseite für die Navigation.",
      ),
      page(
        "/termine",
        "Termine",
        "tum-events-text",
        "Termine",
        "Beispielseite für die Navigation.",
      ),
    ],
    navigation: navigation("tum", [
      ["Start", "/"],
      ["Team", "/team"],
      ["Termine", "/termine"],
      ["RCDS Bayern", "https://www.rcds-bayern.de/"],
    ]),
  },
];
