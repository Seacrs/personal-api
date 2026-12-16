-- Up Migration
CREATE TABLE profile (
    id            INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    name          TEXT NOT NULL,
    title         TEXT NOT NULL,
    headline      TEXT,
    bio           TEXT NOT NULL,
    location      TEXT,
    email         TEXT,
    avatar_url    TEXT,
    resume_url    TEXT,
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO profile (name, title, bio)
VALUES ('Your Name', 'Full-Stack Developer', 'Short bio goes here.');

-- Down Migration
DROP TABLE profile;
