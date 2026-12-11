import type { DemoPageData } from "@rcds/components";
import type { SiteSnapshot } from "@rcds/contracts";

export const fixtureSites: readonly SiteSnapshot<DemoPageData>[] = [
  {
    schemaVersion: 1,
    site: { id: "bayern", name: "Beispiel: Landesverband", language: "de" },
    pages: [
      {
        pathname: "/",
        title: "Entwicklungsbeispiel Bayern",
        content: {
          root: { props: {} },
          content: [
            {
              type: "TextBlock",
              props: {
                id: "bayern-text",
                heading: "Demo für den Landesverband",
                text: "Dieser Text stammt aus den lokalen Beispieldaten\nfür Bayern.",
              },
            },
          ],
        },
      },
    ],
  },
  {
    schemaVersion: 1,
    site: { id: "tum", name: "Beispiel: Hochschulgruppe TUM", language: "de" },
    pages: [
      {
        pathname: "/",
        title: "Entwicklungsbeispiel TUM",
        content: {
          root: { props: {} },
          content: [
            {
              type: "TextBlock",
              props: {
                id: "tum-text",
                heading: "Demo für die Hochschulgruppe TUM",
                text: "Dieser Text stammt aus den lokalen Beispieldaten\nfür TUM.",
              },
            },
          ],
        },
      },
    ],
  },
];
