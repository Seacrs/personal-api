-- Up Migration
CREATE TABLE links (
    id            SERIAL PRIMARY KEY,
    label         TEXT NOT NULL,
    url           TEXT NOT NULL,
    icon          TEXT,
    sort_order    INTEGER NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Down Migration
DROP TABLE links;