import type { DemoPageData, NavigationData } from "@rcds/components";
import type { SiteSnapshot } from "@rcds/contracts";
import { bayernBranding, contentPage, navigation } from "./snapshot";
import { illustration } from "./content";
import { domains, type SiteId } from "./domains";
import { chapters } from "./chapters";
import { sitePages } from "./pages";

type Snapshot = SiteSnapshot<DemoPageData, NavigationData>;

function buildSite(id: SiteId): Snapshot {
  const chapter = chapters[id];
  const name = "RCDS " + chapter.label;
  const domain = domains[id];
  const footer = {
    wordmark: { name: "RCDS", chapter: chapter.label.toLocaleUpperCase("de") },
    addressLines: chapter.address,
    email: chapter.email,
    ...(id === "bayern" && {
      phone: { label: "089 / 1243 - 280", number: "+49891243280" },
      fax: "089 / 1243 - 269",
    }),
  };
  const pages = sitePages(id);
  const externalLinks = Object.entries(domains)
    .filter(([key]) => key !== id)
    .map(([key, host]) => ({
      label: "RCDS " + chapters[key as SiteId].label,
      url: "https://" + host + "/",
    }));
  externalLinks.push({
    label: "RCDS Bundesverband",
    url: "https://www.rcds.de/",
  });
  for (const [label, href] of chapter.tabs) {
    if (
      href.startsWith("https://") &&
      !externalLinks.some((link) => link.url === href)
    )
      externalLinks.push({ label, url: href });
  }

  const files = new Map<string, { src: string; label: string }>();
  for (const page of pages) {
    for (const block of page.content.content) {
      if (block.type === "Downloads") {
        for (const file of block.props.files) files.set(file.src, file);
      }
    }
  }

  const brand = bayernBranding;
  return {
    schemaVersion: 1,
    site: {
      id,
      name,
      domain,
      language: "de",
      footer,
      branding:
        id === "bayern"
          ? brand
          : {
              ...brand,
              logo: { ...brand.logo, alt: name, chapter: chapter.label },
            },
      images:
        id === "bayern"
          ? (Object.keys(domains) as SiteId[]).map(illustration)
          : [illustration(id)],
      files: [...files.values()],
      externalLinks,
    },
    pages: [...pages, contentPage("/suche", "Suche", [])],
    navigation: navigation(id, chapter.tabs),
  };
}

export const sites = (Object.keys(domains) as SiteId[]).map(buildSite);
