import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Puck } from "@puckeditor/core";
import { puckConfig, type DemoPageData } from "@rcds/components";
import { fixtureSites } from "../../../fixtures/sites";
import "@puckeditor/core/puck.css";

function Editor({ initialData }: { initialData: DemoPageData }) {
  const [output, setOutput] = useState<DemoPageData>();

  return (
    <>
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
  const snapshot = fixtureSites.find(({ site }) => site.id === siteId);
  const page = snapshot?.pages.find(({ pathname }) => pathname === "/");

  return (
    <>
      <p>
        Entwicklungsdemo: Änderungen werden weder gespeichert noch
        veröffentlicht.
      </p>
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
      {page && <Editor key={siteId} initialData={page.content} />}
    </>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing editor root element.");
}

createRoot(root).render(<App />);
