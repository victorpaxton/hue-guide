BEGIN;
CREATE TABLE hue.activities (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id text NOT NULL REFERENCES hue.members(id) ON DELETE CASCADE,
  author varchar(80) NOT NULL,
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 4000),
  photo bytea CHECK (octet_length(photo) <= 500000),
  published_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON hue.activities TO hue_app;
COMMIT;
