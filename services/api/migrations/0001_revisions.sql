-- Every saved state of an editable document is kept as an immutable revision.
CREATE TABLE revisions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    site_id TEXT NOT NULL,
    document TEXT NOT NULL,
    data TEXT NOT NULL,
    restored_from INTEGER REFERENCES revisions (id),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX revisions_by_document ON revisions (site_id, document, id);

-- The latest publication of a document is its live revision.
CREATE TABLE publications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    revision_id INTEGER NOT NULL REFERENCES revisions (id),
    published_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TRIGGER revisions_are_immutable BEFORE UPDATE ON revisions
BEGIN
    SELECT RAISE(ABORT, 'revisions are immutable');
END;

CREATE TRIGGER revisions_are_permanent BEFORE DELETE ON revisions
BEGIN
    SELECT RAISE(ABORT, 'revisions are permanent');
END;
