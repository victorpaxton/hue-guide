-- Run once as the migration owner, not as the web function login.
BEGIN;
CREATE SCHEMA hue;
REVOKE ALL ON SCHEMA hue FROM PUBLIC;

CREATE TABLE hue.members (
  id text PRIMARY KEY,
  role text NOT NULL DEFAULT 'STUDENT' CHECK (role IN ('STUDENT', 'TEACHER')),
  nickname varchar(32) NOT NULL DEFAULT '',
  avatar smallint NOT NULL DEFAULT 0 CHECK (avatar BETWEEN 0 AND 4),
  generation uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE hue.progress (
  owner_id text REFERENCES hue.members ON DELETE CASCADE,
  story text NOT NULL,
  first_open timestamptz NOT NULL DEFAULT now(),
  last_open timestamptz NOT NULL DEFAULT now(),
  last_arrival timestamptz,
  simulated_at timestamptz,
  listened_at timestamptz,
  PRIMARY KEY (owner_id, story)
);

CREATE TABLE hue.playbacks (
  owner_id text NOT NULL,
  story text NOT NULL,
  id uuid NOT NULL,
  started_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_id, story, id),
  FOREIGN KEY (owner_id, story) REFERENCES hue.progress ON DELETE CASCADE
);

CREATE TABLE hue.attempts (
  owner_id text NOT NULL,
  story text NOT NULL,
  id uuid NOT NULL,
  score smallint NOT NULL CHECK (score BETWEEN 0 AND 3),
  graded_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_id, id),
  FOREIGN KEY (owner_id, story) REFERENCES hue.progress ON DELETE CASCADE
);

CREATE TABLE hue.stamps (
  owner_id text NOT NULL,
  story text NOT NULL,
  earned_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_id, story),
  FOREIGN KEY (owner_id, story) REFERENCES hue.progress ON DELETE CASCADE
);
CREATE INDEX stamp_totals ON hue.stamps (story);

CREATE TABLE hue.photos (
  owner_id text NOT NULL,
  story text NOT NULL,
  revision uuid NOT NULL UNIQUE,
  state text NOT NULL DEFAULT 'private' CHECK (state IN ('private','pending','approved','rejected')),
  consent_at timestamptz,
  CHECK (state NOT IN ('pending','approved') OR consent_at IS NOT NULL),
  PRIMARY KEY (owner_id, story),
  FOREIGN KEY (owner_id, story) REFERENCES hue.stamps ON DELETE CASCADE
);
CREATE INDEX shared_photos ON hue.photos (story) WHERE state='approved';

CREATE TABLE hue.reports (
  revision uuid REFERENCES hue.photos(revision) ON DELETE CASCADE,
  reporter text REFERENCES hue.members ON DELETE CASCADE,
  reported_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (revision, reporter)
);

-- Drain after commit. A failed object deletion cannot re-expose a postcard.
CREATE TABLE hue.retired (revision uuid PRIMARY KEY);
CREATE FUNCTION hue.retire_photo() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO hue.retired VALUES (OLD.revision) ON CONFLICT DO NOTHING;
  RETURN OLD;
END $$;
CREATE TRIGGER retire_photo AFTER DELETE ON hue.photos FOR EACH ROW EXECUTE FUNCTION hue.retire_photo();

CREATE ROLE hue_app NOLOGIN;
GRANT USAGE ON SCHEMA hue TO hue_app;
GRANT SELECT, INSERT(id), UPDATE(nickname, avatar, generation) ON hue.members TO hue_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON hue.progress, hue.playbacks, hue.reports, hue.retired TO hue_app;
GRANT SELECT, INSERT ON hue.attempts, hue.stamps TO hue_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON hue.photos TO hue_app;
COMMIT;
