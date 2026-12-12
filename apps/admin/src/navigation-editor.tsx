import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Puck } from "@puckeditor/core";
import {
  MAX_NAV_TABS,
  countNavTabs,
  linkTargetsForSite,
  navigationConfig,
  type DemoPageData,
  type NavigationData,
  type NavigationMetadata,
} from "@rcds/components";
import type { SiteSnapshot } from "@rcds/contracts";
import { findMissingPageLink } from "../../../sites/snapshot";
import { documentApi, type Revision, type RevisionSummary } from "./api";

const AUTOSAVE_DELAY_MS = 800;

// A desktop viewport exposes all tabs for drag and drop.
const VIEWPORTS = [
  {
    width: 1440,
    height: "auto" as const,
    label: "Desktop",
    icon: "Monitor" as const,
  },
];

type SaveStatus = "saved" | "saving" | "error";

type EditorState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: NavigationData; key: number };

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortKeys);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([key, item]) => [key, sortKeys(item)]),
    );
  }
  return value;
}

/** Keeps only the persisted part of Puck's data, with stable key order, so unchanged states compare equal. */
function normalize(data: NavigationData): NavigationData {
  return sortKeys({ root: data.root, content: data.content }) as NavigationData;
}

function serialize(data: NavigationData): string {
  return JSON.stringify(normalize(data));
}

const dateFormat = new Intl.DateTimeFormat("de-DE", {
  dateStyle: "short",
  timeStyle: "medium",
});

export function NavigationEditor({
  snapshot,
}: {
  snapshot: SiteSnapshot<DemoPageData, NavigationData>;
}) {
  const { site, pages } = snapshot;
  const api = useMemo(
    () => documentApi<NavigationData>(site.id, "navigation"),
    [site.id],
  );
  const metadata = useMemo<NavigationMetadata>(
    () => ({
      branding: site.branding,
      submenus: site.submenus,
      linkTargets: linkTargetsForSite(site, pages),
    }),
    [site, pages],
  );

  const [editor, setEditor] = useState<EditorState>({ status: "loading" });
  const [revisions, setRevisions] = useState<RevisionSummary[]>([]);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [notice, setNotice] = useState<string>();
  const [tabCount, setTabCount] = useState(0);
  // The tab limit applies to tabs only; dropdown entries can always be added.
  const config = useMemo(() => {
    const canAdd = tabCount < MAX_NAV_TABS;
    const { NavTab } = navigationConfig.components;
    return {
      ...navigationConfig,
      components: {
        ...navigationConfig.components,
        NavTab: {
          ...NavTab,
          permissions: { insert: canAdd, duplicate: canAdd },
        },
      },
    };
  }, [tabCount]);

  const lastSaved = useRef<{
    json: string;
    revision: Revision<NavigationData>;
  }>(undefined);
  const pending = useRef<NavigationData>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const missingLinkNotice = useCallback(
    (data: NavigationData) => {
      const link = findMissingPageLink(data, pages);
      if (link) {
        return `Die Seite „${link.href}“ fehlt. Wähle vor dem Veröffentlichen für „${link.label}“ ein neues Ziel oder entferne den Eintrag.`;
      }
    },
    [pages],
  );

  const showRevision = useCallback(
    (revision: Revision<NavigationData>, message?: string) => {
      lastSaved.current = { json: serialize(revision.data), revision };
      pending.current = undefined;
      setNotice(missingLinkNotice(revision.data) ?? message);
      setTabCount(countNavTabs(revision.data));
      setEditor((previous) => ({
        status: "ready",
        data: revision.data,
        key: previous.status === "ready" ? previous.key + 1 : 0,
      }));
      setSaveStatus("saved");
    },
    [missingLinkNotice],
  );

  const refreshRevisions = useCallback(async () => {
    setRevisions(await api.list());
  }, [api]);

  const load = useCallback(async () => {
    setEditor({ status: "loading" });
    try {
      const revision =
        (await api.latest()) ??
        (await api.save(normalize(snapshot.navigation)));
      showRevision(revision);
      await refreshRevisions();
    } catch {
      setEditor({ status: "error" });
    }
  }, [api, snapshot.navigation, showRevision, refreshRevisions]);

  useEffect(() => {
    void load();
  }, [load]);

  /** Saves the pending state as a new revision; saves run strictly in order. */
  const flush = useCallback((): Promise<
    Revision<NavigationData> | undefined
  > => {
    clearTimeout(timer.current);
    const result = queue.current.then(async () => {
      const data = pending.current;
      if (!data || serialize(data) === lastSaved.current?.json) {
        pending.current = undefined;
        setSaveStatus("saved");
        return lastSaved.current?.revision;
      }
      try {
        const revision = await api.save(normalize(data));
        lastSaved.current = { json: serialize(revision.data), revision };
        if (pending.current === data) {
          pending.current = undefined;
          setSaveStatus("saved");
        }
        await refreshRevisions();
        return revision;
      } catch {
        setSaveStatus("error");
        return undefined;
      }
    });
    queue.current = result;
    return result;
  }, [api, refreshRevisions]);

  const handleChange = useCallback(
    (data: NavigationData) => {
      setTabCount(countNavTabs(data));
      if (!pending.current && serialize(data) === lastSaved.current?.json) {
        return;
      }
      pending.current = data;
      setSaveStatus("saving");
      setNotice(missingLinkNotice(data));
      clearTimeout(timer.current);
      timer.current = setTimeout(() => void flush(), AUTOSAVE_DELAY_MS);
    },
    [flush, missingLinkNotice],
  );

  const handlePublish = useCallback(
    async (data: NavigationData) => {
      pending.current = data;
      const revision = await flush();
      if (!revision) {
        setNotice("Veröffentlichen fehlgeschlagen: Speichern nicht möglich.");
        return;
      }
      const warning = missingLinkNotice(revision.data);
      if (warning) {
        setNotice(warning);
        return;
      }
      try {
        await api.publish(revision.id);
        await refreshRevisions();
        setNotice(`Version ${revision.id} ist jetzt veröffentlicht.`);
      } catch {
        setNotice("Veröffentlichen fehlgeschlagen.");
      }
    },
    [api, flush, refreshRevisions, missingLinkNotice],
  );

  const handleRestore = useCallback(
    async (id: number) => {
      await flush();
      try {
        const revision = await api.restore(id);
        showRevision(
          revision,
          `Version ${id} wurde als neue Version ${revision.id} wiederhergestellt.`,
        );
        await refreshRevisions();
      } catch {
        setNotice("Wiederherstellen fehlgeschlagen.");
      }
    },
    [api, flush, showRevision, refreshRevisions],
  );

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (pending.current) {
        event.preventDefault();
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => {
      clearTimeout(timer.current);
      window.removeEventListener("beforeunload", warn);
    };
  }, []);

  if (editor.status === "loading") {
    return <p>Navigation wird geladen …</p>;
  }
  if (editor.status === "error") {
    return (
      <p role="alert">
        Die API ist nicht erreichbar, daher kann die Navigation nicht
        gespeichert werden.{" "}
        <button type="button" onClick={() => void load()}>
          Erneut versuchen
        </button>
      </p>
    );
  }

  const currentId = lastSaved.current?.revision.id;

  return (
    <>
      <details className="admin-revisions">
        <summary>Versionen ({revisions.length})</summary>
        <ol>
          {revisions.map((revision) => (
            <li key={revision.id}>
              <span>
                Version {revision.id} ·{" "}
                {dateFormat.format(new Date(revision.createdAt))}
                {revision.restoredFrom !== null &&
                  ` · wiederhergestellt aus Version ${revision.restoredFrom}`}
                {revision.published && " · veröffentlicht"}
                {revision.id === currentId && " · aktueller Stand"}
              </span>
              {revision.id !== currentId && (
                <button
                  type="button"
                  onClick={() => void handleRestore(revision.id)}
                >
                  Wiederherstellen
                </button>
              )}
            </li>
          ))}
        </ol>
      </details>
      {notice && <p role="status">{notice}</p>}
      <Puck
        key={editor.key}
        config={config}
        data={editor.data}
        metadata={metadata}
        viewports={VIEWPORTS}
        headerTitle={`Navigation · ${site.name}`}
        onChange={handleChange}
        onPublish={(data) => void handlePublish(data)}
        overrides={{
          headerActions: ({ children }) => (
            <>
              <SaveIndicator status={saveStatus} />
              {children}
            </>
          ),
        }}
      />
    </>
  );
}

function SaveIndicator({ status }: { status: SaveStatus }) {
  const text = {
    saved: "Alle Änderungen gespeichert",
    saving: "Speichert …",
    error: "Speichern fehlgeschlagen",
  }[status];
  return (
    <span role="status" className={`admin-save admin-save--${status}`}>
      {text}
    </span>
  );
}
