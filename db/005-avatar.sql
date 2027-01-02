BEGIN;
-- Preserve the legacy numeric selector for older clients.
ALTER TABLE hue.members
  ADD COLUMN avatar_id uuid,
  ADD COLUMN portrait bytea,
  ADD CONSTRAINT portrait_pair CHECK ((avatar_id IS NULL) = (portrait IS NULL)),
  ADD CONSTRAINT portrait_size CHECK (octet_length(portrait) <= 100000);
GRANT UPDATE (avatar_id, portrait) ON hue.members TO hue_app;
COMMIT;
