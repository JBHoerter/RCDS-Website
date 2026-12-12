import type { DemoPageData, NavigationData } from "@rcds/components";
import type { PageSnapshot, SiteBranding, SiteSnapshot } from "@rcds/contracts";

const sampleImages = [
  { label: "Innenhof der Universität", src: "/cards/campus.webp" },
  { label: "Vortrag im Hörsaal", src: "/cards/lecture.webp" },
  { label: "Reichstag in Berlin", src: "/cards/berlin.webp" },
];

const sampleFiles = [
  { label: "Programm des Hochschulforums", src: "/programm.pdf", bytes: 11970 },
];

function contentPage(
  pathname: PageSnapshot["pathname"],
  title: string,
  content: DemoPageData["content"],
  details: DemoPageData["root"]["props"] = {},
): PageSnapshot<DemoPageData> {
  return { pathname, title, content: { root: { props: details }, content } };
}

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
      files: sampleFiles,
      people: [
        {
          id: "anna",
          name: "Anna Beispiel",
          chapter: "München",
          email: "anna@example.org",
        },
        { id: "max", name: "Max Muster", chapter: "Augsburg" },
      ],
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
      contentPage("/ueber-den-rcds", "Über den RCDS", [
        {
          type: "TextBlock",
          props: {
            id: "bayern-about-text",
            heading: "An den Hochschulen vor Ort",
            body: '<p>Unsere <strong>Hochschulgruppen</strong> vertreten Studierende in Bayern. <a href="/verband/hochschulgruppen">Zur Übersicht</a></p><ul><li>Hochschulpolitik</li><li>Veranstaltungen und Austausch</li></ul>',
            columns: [
              { heading: "Semester", values: "Sommersemester\nWintersemester" },
              {
                heading: "Beispielveranstaltung",
                values: "Hochschulforum\nSemesterauftakt",
              },
            ],
          },
        },
        {
          type: "Images",
          props: {
            id: "bayern-gallery",
            layout: "strip",
            enlarge: true,
            images: [
              {
                src: "/cards/campus.webp",
                alt: "Studierende im Innenhof einer Universität",
                caption: "Auf dem Campus",
              },
              {
                src: "/cards/lecture.webp",
                alt: "Vortrag im Hörsaal",
                caption: "Im Hörsaal",
              },
              {
                src: "/cards/berlin.webp",
                alt: "Reichstagsgebäude",
                caption: "Studienfahrt nach Berlin",
              },
            ],
          },
        },
      ]),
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
      contentPage("/verband/landesvorstand", "Landesvorstand", [
        {
          type: "People",
          props: {
            id: "bayern-board",
            heading: "Vorstand (Beispiel)",
            layout: "cards",
            people: [
              {
                personId: "anna",
                role: "Vorsitzende",
                term: "2026/27",
                biography:
                  "<p>Studiert <strong>Politikwissenschaft</strong> in München.</p>",
              },
              {
                personId: "max",
                role: "Stellvertretender Vorsitzender",
                term: "2026/27",
              },
            ],
          },
        },
      ]),
      page(
        "/verband/hochschulgruppen",
        "Hochschulgruppen",
        "bayern-groups-text",
        "Hochschulgruppen",
        "Beispielseite für die Dropdown-Navigation.",
      ),
      contentPage("/termine", "Termine", [
        {
          type: "CollectionList",
          props: {
            id: "bayern-calendar",
            heading: "Veranstaltungen",
            collection: "events",
            order: "asc",
            limit: 0,
            empty: "Aktuell sind keine Termine geplant.",
          },
        },
        {
          type: "Form",
          props: {
            id: "forum-registration",
            preset: "event",
            event: "/termine/hochschulforum",
            heading: "Anmeldung zum Hochschulforum",
            questions: [
              {
                label: "Status",
                type: "select",
                required: true,
                options: "Mitglied\nGast",
              },
              {
                label: "Hochschulgruppe",
                type: "text",
                required: false,
                options: "",
              },
            ],
            confirmation: "Vielen Dank für deine Anmeldung zum Hochschulforum.",
          },
        },
        {
          type: "Form",
          props: {
            id: "meeting-registration",
            preset: "event",
            event: "/termine/semesterauftakt",
            heading: "Anmeldung zum Semesterauftakt",
            questions: [
              {
                label: "Status",
                type: "select",
                required: true,
                options: "Erstsemester\nHöheres Semester\nAlumni",
              },
              {
                label: "Ich möchte Informationen zur Mitgliedschaft.",
                type: "checkbox",
                required: false,
                options: "",
              },
            ],
            confirmation: "Wir freuen uns auf den Semesterauftakt mit dir.",
          },
        },
      ]),
      contentPage("/termine/semesterauftakt", "Semesterauftakt", [], {
        collection: "events",
        date: "2027-10-18",
        time: "18:00",
        location: "Augsburg",
        summary: "Kennenlernabend für Studierende und Alumni.",
        backLink: "/termine",
        registration: "/termine",
      }),
      contentPage(
        "/termine/hochschulforum",
        "Hochschulforum",
        [
          {
            type: "Downloads",
            props: {
              id: "forum-program",
              heading: "Unterlagen",
              files: [
                { src: "/programm.pdf", label: "Programm herunterladen" },
              ],
            },
          },
        ],
        {
          collection: "events",
          date: "2027-04-17",
          time: "10:00",
          endTime: "15:00",
          location: "München",
          summary:
            "Die Hochschulgruppen diskutieren Studienbedingungen in Bayern.",
          backLink: "/termine",
          registration: "/termine",
        },
      ),
      contentPage("/presse", "Presse", [
        {
          type: "CollectionList",
          props: {
            id: "bayern-press",
            heading: "Pressemitteilungen",
            collection: "press",
            order: "desc",
            limit: 10,
            empty: "Keine aktuellen Meldungen.",
          },
        },
      ]),
      contentPage(
        "/presse/hochschulforum",
        "Einladung zum Hochschulforum",
        [
          {
            type: "TextBlock",
            props: {
              id: "forum-quote",
              heading: "",
              body: "<blockquote><p>Wir wollen von Studierenden hören, was sie an ihrer Hochschule verändern würden.</p></blockquote>",
              attribution: "Anna Beispiel",
              references: [{ source: "Beispielmitteilung des Landesverbands" }],
            },
          },
        ],
        {
          collection: "press",
          date: "2027-03-01",
          byline: "Presse-Team",
          summary: "Im April kommen die Hochschulgruppen in München zusammen.",
          backLink: "/presse",
        },
      ),
      contentPage("/kontakt", "Kontakt", [
        {
          type: "Form",
          props: {
            id: "bayern-contact",
            preset: "contact",
            nameRequired: true,
          },
        },
      ]),
      contentPage("/mitglied-werden", "Werde Mitglied", [
        {
          type: "Form",
          props: {
            id: "bayern-join",
            preset: "membership",
            confirmation: "Danke für deinen Mitgliedsantrag.",
          },
        },
      ]),
      contentPage("/foerdermitgliedschaft", "Fördermitgliedschaft", [
        {
          type: "Form",
          props: {
            id: "bayern-support",
            preset: "supporter",
            mandate:
              "Ich ermächtige den Förderverein, den vereinbarten Jahresbeitrag per SEPA-Lastschrift einzuziehen.",
            confirmation: "Danke für Ihren Antrag auf Fördermitgliedschaft.",
          },
        },
      ]),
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
      files: sampleFiles,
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
      contentPage("/termine", "Termine", [
        {
          type: "CollectionList",
          props: {
            id: "tum-events",
            heading: "Veranstaltungen",
            collection: "events",
            order: "asc",
            limit: 0,
            empty: "Aktuell sind keine Termine geplant.",
          },
        },
      ]),
    ],
    navigation: navigation("tum", [
      ["Start", "/"],
      ["Team", "/team"],
      ["Termine", "/termine"],
      ["RCDS Bayern", "https://www.rcds-bayern.de/"],
    ]),
  },
];
