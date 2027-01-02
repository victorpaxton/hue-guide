BEGIN;
ALTER TABLE hue.activities ADD COLUMN revision integer NOT NULL DEFAULT 1;
GRANT UPDATE (headline, body, photo, extra_photos, revision), DELETE ON hue.activities TO hue_app;
COMMIT;
