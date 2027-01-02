BEGIN;
-- Existing posts retain their body and optional cover. A null headline
-- distinguishes them from articles with a teacher-supplied headline.
ALTER TABLE hue.activities
  ADD COLUMN headline varchar(160) CHECK (btrim(headline) <> ''),
  ADD COLUMN extra_photos bytea[] NOT NULL DEFAULT '{}',
  ADD CONSTRAINT activity_gallery_size CHECK (
    cardinality(extra_photos) <= 9 AND (photo IS NOT NULL OR cardinality(extra_photos) = 0)
  );
COMMIT;
