import type { DemoPageData } from "@rcds/components";
import type { SiteSnapshot } from "@rcds/contracts";

export const fixtureSites: readonly SiteSnapshot<DemoPageData>[] = [
  {
    schemaVersion: 1,
    site: {
      id: "bayern",
      name: "Beispiel: Landesverband",
      language: "de",
      footer: {
        wordmark: { name: "RCDS", chapter: "BAYERN" },
        addressLines: ["Mies-van-der-Rohe-Straße 1", "80807 München"],
        phone: { label: "089 / 1243 - 280", number: "+49891243280" },
        fax: "089 / 1243 - 269",
        email: "info@rcds-bayern.de",
      },
    },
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
    site: {
      id: "tum",
      name: "Beispiel: Hochschulgruppe TUM",
      language: "de",
      footer: {
        wordmark: { name: "RCDS", chapter: "TUM" },
        addressLines: ["Musterstraße 1 (Beispieladresse)", "00000 Musterstadt"],
        email: "kontakt@example.invalid",
      },
    },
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
