// Run after tsc -p tsconfig.scripts.json. Creates a disposable, socket-only
// database; never connect to a configured DATABASE_URL or real object storage.
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { randomUUID } = require("node:crypto");
const { mkdtempSync, readFileSync, rmSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { Client } = require("pg");
const { gallery, updateRecord, passport } = require("../.scripts-build/server/progress");
const { readPhoto, updatePhoto, upload } = require("../.scripts-build/server/photos");

test("sharing is immediate without configuration and requires explicit consent, reports hide photos, and stamp counts survive withdrawal", async (t) => {
  const root = mkdtempSync("/tmp/hue-postcards-");
  const data = join(root, "db");
  t.after(() => rmSync(root, { recursive: true, force: true }));
  execFileSync("initdb", ["-D", data, "-U", "test", "-A", "trust", "--no-locale"]);
  execFileSync("pg_ctl", ["-D", data, "-l", join(root, "log"), "-o", `-k ${root} -h ''`, "-w", "start"]);
  try {
    process.env.DATABASE_URL = `postgres://test@localhost/postgres?host=${encodeURIComponent(root)}`;
    Object.assign(process.env, {
      HUE_STORAGE_ENDPOINT: "https://example.invalid",
      HUE_STORAGE_REGION: "test",
      HUE_STORAGE_BUCKET: "test",
      HUE_STORAGE_KEY: "test",
      HUE_STORAGE_SECRET: "test",
    });
    t.mock.method(globalThis, "fetch", async () => new Response("photo"));
    const db = new Client({ connectionString: process.env.DATABASE_URL });
    await db.connect();
    db.on("error", () => {});
    await db.query(readFileSync("db/001-community.sql", "utf8"));
    const story = "dai-noi-hue.ngo-mon";
    const generation = randomUUID();
    await db.query("INSERT INTO hue.members(id,generation) VALUES('owner',$1),('viewer',$1)", [
      generation,
    ]);
    await db.query("INSERT INTO hue.progress(owner_id,story) VALUES('owner',$1)", [story]);
    await db.query("INSERT INTO hue.stamps(owner_id,story) VALUES('owner',$1)", [story]);
    await db.query(readFileSync("db/005-avatar.sql", "utf8"));
    await db.query("SET ROLE hue_app");
    const profile = { action: "profile", generation, nickname: "Lan" };
    const photo = "data:image/jpeg;base64," + readFileSync("assets/images/preview/dai-noi-hue/ngo-mon.jpg").toString("base64");
    await updateRecord(db, "owner", { ...profile, portrait: photo });
    const saved = await passport(db, "owner");
    assert.ok(saved.avatarId);
    const read = { action: "avatar", generation, avatarId: saved.avatarId };
    await assert.rejects(updateRecord(db, "viewer", read));
    const { uri } = await updateRecord(db, "owner", read);
    const metadata = await require("sharp")(Buffer.from(uri.split(",")[1], "base64")).metadata();
    assert.equal(metadata.width, 192);
    assert.equal(metadata.height, 192);
    await updateRecord(db, "owner", profile);
    assert.equal((await passport(db, "owner")).avatarId, saved.avatarId);
    await assert.rejects(updateRecord(db, "owner", { ...profile, portrait: "bad" }));
    await updateRecord(db, "owner", { ...profile, portrait: null });
    assert.equal((await passport(db, "owner")).avatarId, null);
    await db.query("RESET ROLE");
    const capture = (consent) =>
      upload(
        new Request("https://example.invalid/api/souvenir", {
          method: "POST",
          headers: { "x-hue-story": story, "x-hue-generation": generation, "x-hue-consent": consent },
          body: readFileSync("assets/images/preview/dai-noi-hue/ngo-mon.jpg"),
        }),
        "owner",
      );
    await assert.rejects(capture("review"), { status: 409 });
    const book = await capture("instant");
    assert.equal(book.stamps[story].sharing, "approved");
    const revision = book.stamps[story].photoFile.slice(0, -4);
    const change = (action, consent) =>
      updatePhoto(db, "owner", { action, revision, generation, consent });
    assert.deepEqual(await gallery(db, story), { students: 1, total: 1, photos: [revision] });
    assert.equal((await readPhoto("viewer", revision)).status, 200);
    await change("withdraw");
    assert.deepEqual(await gallery(db, story), { students: 1, total: 0, photos: [] });
    await assert.rejects(change("share", true), { status: 409 });
    await assert.rejects(change("share", false), { status: 409 });
    assert.equal((await change("share", "instant")).stamps[story].sharing, "approved");
    await updatePhoto(db, "viewer", { action: "report", revision, generation });
    assert.equal((await gallery(db, story)).total, 0);
    await assert.rejects(readPhoto("viewer", revision), { status: 404 });
    await change("withdraw");
    await assert.rejects(change("share", "instant"), { status: 409 });
    await assert.rejects(change("share", "review"), { status: 409 });
    assert.equal((await gallery(db, story)).total, 0);
    await db.end();
  } finally {
    execFileSync("pg_ctl", ["-D", data, "-m", "fast", "-w", "stop"]);
  }
});
