import type { DemoPageData, NavigationData } from "@rcds/components";
import type { SiteSnapshot } from "@rcds/contracts";
import { bayernBranding, contentPage, navigation } from "./snapshot";
import { heroes } from "./home";
import { domains, type SiteId } from "./domains";
import { chapters } from "./chapters";
import { sitePages } from "./pages";

type Snapshot = SiteSnapshot<DemoPageData, NavigationData>;

function buildSite(id: SiteId): Snapshot {
  const chapter = chapters[id];
  const name = "RCDS " + chapter.label;
  const domain = domains[id];
  const footer = {
    showContactForm: id !== "bayern" && id !== "regensburg",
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
  const submenus: Record<string, { label: string; url: string }[]> = {};
  if (id === "bayern") {
    submenus["/hochschulgruppen"] = externalLinks.map(({ label, url }) => ({
      label: label.replace(/^RCDS /, ""),
      url,
    }));
  }
  if (id === "lmu" || id === "bayreuth") {
    const section =
      id === "lmu"
        ? "/hochschulwahl/liste-jura"
        : "/veroeffentlichungen/tiefergehen";
    submenus[section] = pages
      .filter(
        ({ pathname, content }) =>
          pathname.startsWith(section + "/") ||
          content.root.props?.backLink === section,
      )
      .map(({ pathname, title }) => ({ label: title, url: pathname }));
  }
  const parentSite = externalLinks.find(
    (link) => link.url === "https://" + domains.bayern + "/",
  );
  const utilityLinks = parentSite ? [parentSite] : [];
  if (id !== "hfp") {
    utilityLinks.push({ label: "Impressum", url: "/impressum" });
    if (id !== "bamberg" && id !== "wuerzburg") {
      utilityLinks.push({ label: "Datenschutz", url: "/datenschutz" });
      if (id !== "lmu")
        utilityLinks.push({ label: "Kontakt", url: "/kontakt" });
    }
    if (id === "regensburg")
      utilityLinks.push({ label: "Gewinnspiele", url: "/meta/gewinnspiele" });
  }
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
  const images = new Map<string, string>();
  const hero = heroes[id];
  images.set(hero.image, "Startseite · Titelbild");
  if (hero.secondImage)
    images.set(hero.secondImage, "Startseite · Titelbild 2");
  for (const page of pages) {
    for (const block of page.content.content) {
      if (block.type === "Downloads") {
        for (const file of block.props.files) files.set(file.src, file);
      }
      if (block.type === "Images") {
        for (const image of block.props.images)
          images.set(image.src, image.alt);
      }
      if (block.type === "TextBlock" && block.props.icon) {
        images.set(block.props.icon, block.props.heading);
      }
      if (block.type === "People") {
        for (const person of block.props.people) {
          if (person.image) images.set(person.image, person.name || page.title);
        }
      }
      if (block.type === "LinkCards") {
        for (const card of block.props.cards) {
          if (card.image) images.set(card.image, card.title);
        }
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
      hero,
      submenus,
      utilityLinks,
      social: chapter.social,
      branding: {
        ...brand,
        logo: {
          ...brand.logo,
          src: id === "bayern" ? brand.logo.src : "/branding/" + id + ".svg",
          alt: name,
          aspectRatio: chapter.logoRatio,
        },
      },
      images: [...images].map(([src, label]) => ({ src, label })),
      files: [...files.values()],
      externalLinks,
    },
    pages: [...pages, contentPage("/suche", "Suche", [])],
    navigation: navigation(id, chapter.tabs),
  };
}

export const sites = (Object.keys(domains) as SiteId[]).map(buildSite);
