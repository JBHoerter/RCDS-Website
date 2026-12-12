import { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Puck } from "@puckeditor/core";
import {
  pageEditorData,
  pageMetadataForSite,
  puckConfig,
  type DemoPageData,
} from "@rcds/components";
import { fixtureSites } from "../../../fixtures/sites";
import { NavigationEditor } from "./navigation-editor";
import "@puckeditor/core/puck.css";
import "./admin.css";

type Area = "page" | "navigation";

function PageEditor({ snapshot }: { snapshot: (typeof fixtureSites)[number] }) {
  const { site, pages } = snapshot;
  const [pathname, setPathname] = useState("/");
  const page = pages.find((item) => item.pathname === pathname) ?? pages[0];
  const initialData = useMemo(
    () => page && pageEditorData(page.content),
    [page],
  );
  const [drafts, setDrafts] = useState<Record<string, DemoPageData>>({});
  const [output, setOutput] = useState<DemoPageData>();
  const metadata = useMemo(
    () =>
      pageMetadataForSite(
        site,
        pages.map((item) => ({
          ...item,
          content: drafts[item.pathname] ?? item.content,
        })),
        "admin",
      ),
    [site, pages, drafts],
  );

  if (!page || !initialData) return null;

  return (
    <>
      <div className="admin-toolbar">
        <label>
          Seite:{" "}
          <select
            value={page.pathname}
            onChange={(event) => {
              setPathname(event.target.value);
              setOutput(undefined);
            }}
          >
            {pages.map(({ pathname, title }) => (
              <option key={pathname} value={pathname}>
                {pathname === "/" ? "Startseite" : title}
              </option>
            ))}
          </select>
        </label>
        <span>
          Entwicklungsdemo: Änderungen an Seiten werden weder gespeichert noch
          veröffentlicht.
        </span>
      </div>
      {output && (
        <details>
          <summary>Lokales JSON-Ergebnis (nicht veröffentlicht)</summary>
          <pre>{JSON.stringify(output, null, 2)}</pre>
        </details>
      )}
      <Puck
        key={page.pathname}
        config={puckConfig}
        metadata={metadata}
        data={drafts[page.pathname] ?? initialData}
        onChange={(data) =>
          setDrafts((current) => ({ ...current, [page.pathname]: data }))
        }
        onPublish={setOutput}
      />
    </>
  );
}

function App() {
  const [siteId, setSiteId] = useState(fixtureSites[0].site.id);
  const [area, setArea] = useState<Area>("navigation");
  const snapshot = fixtureSites.find(({ site }) => site.id === siteId);

  return (
    <>
      <div className="admin-toolbar">
        <label>
          Beispielwebsite:{" "}
          <select
            value={siteId}
            onChange={(event) => setSiteId(event.target.value)}
          >
            {fixtureSites.map(({ site }) => (
              <option key={site.id} value={site.id}>
                {site.name}
              </option>
            ))}
          </select>
        </label>
        <div role="tablist" aria-label="Bereich">
          {(
            [
              ["navigation", "Navigation"],
              ["page", "Seiten"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={area === value}
              onClick={() => setArea(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {snapshot && area === "navigation" && (
        <NavigationEditor key={siteId} snapshot={snapshot} />
      )}
      {snapshot && area === "page" && (
        <PageEditor key={siteId} snapshot={snapshot} />
      )}
    </>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing editor root element.");
}

createRoot(root).render(<App />);
