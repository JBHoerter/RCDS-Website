import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Puck } from "@puckeditor/core";
import { puckConfig, type DemoPageData } from "@rcds/components";
import { fixtureSites } from "../../../fixtures/sites";
import { NavigationEditor } from "./navigation-editor";
import "@puckeditor/core/puck.css";
import "./admin.css";

type Area = "page" | "navigation";

function PageEditor({ initialData }: { initialData: DemoPageData }) {
  const [output, setOutput] = useState<DemoPageData>();

  return (
    <>
      <p>
        Entwicklungsdemo: Änderungen an Seiten werden weder gespeichert noch
        veröffentlicht.
      </p>
      {output && (
        <details>
          <summary>Lokales JSON-Ergebnis (nicht veröffentlicht)</summary>
          <pre>{JSON.stringify(output, null, 2)}</pre>
        </details>
      )}
      <Puck config={puckConfig} data={initialData} onPublish={setOutput} />
    </>
  );
}

function App() {
  const [siteId, setSiteId] = useState(fixtureSites[0].site.id);
  const [area, setArea] = useState<Area>("navigation");
  const snapshot = fixtureSites.find(({ site }) => site.id === siteId);
  const page = snapshot?.pages.find(({ pathname }) => pathname === "/");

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
              ["page", "Startseite"],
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
      {page && area === "page" && (
        <PageEditor key={siteId} initialData={page.content} />
      )}
    </>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing editor root element.");
}

createRoot(root).render(<App />);
