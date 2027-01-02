// Run after a web export with playwright-core and its Chromium browser available.
// Serve only local export files and synthetic account data, never a live API.
const { strict: assert } = require("node:assert");
const { test, before, after } = require("node:test");
const { chromium } = require("playwright-core");
const { resolve } = require("node:path");
const { existsSync } = require("node:fs");

const story = "dai-noi-hue.ngo-mon";
const origin = "http://localhost:8000";
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
});
after(async () => browser?.close());

async function setup(t) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    permissions: ["camera"],
    serviceWorkers: "block",
  });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  const stamp = { earnedAt: "2026-12-31T16:30:00Z" };
  const book = {
    generation: "test",
    avatarId: null,
    nickname: "",
    stamps: { [story]: stamp },
    listenedStopIds: [story],
    visited: [],
    explored: [story],
    attempts: 1,
  };
  await page.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== origin) return route.abort();
    const path = decodeURIComponent(url.pathname);
    if (path === "/api/session")
      return route.fulfill({ json: { member: { id: "test", expires: Date.now() + 60000 } } });
    if (path === "/api/community") {
      const { action } = req.postDataJSON();
      return route.fulfill({
        json: action === "gallery" ? { students: 7, total: 2, photos: ["one", "two"] } : book,
      });
    }
    if (path === "/api/souvenir") {
      if (req.headers()["content-type"] === "image/jpeg") {
        stamp.photoFile = "mine.jpg";
        const consent = req.headers()["x-hue-consent"];
        stamp.sharing =
          consent === "instant" ? "approved" : "private";
        return route.fulfill({ json: book });
      }
      if (req.postDataJSON().action === "share") {
        stamp.sharing = "approved";
        return route.fulfill({ json: book });
      }
      if (req.postDataJSON().action === "read")
        return route.fulfill({ path: "assets/images/preview/dai-noi-hue/ngo-mon.jpg" });
    }
    const file = resolve("dist", "." + (path === "/" ? "/index" : path.replace(story, "[id]")));
    if (!file.startsWith(resolve("dist") + "/")) return route.abort();
    return route.fulfill({
      path: existsSync(file + ".html") ? file + ".html" : existsSync(file) ? file : "dist/index.html",
    });
  });
  return page;
}

for (const lang of ["vi", "en"]) {
  test(`360° tour starts ${lang} speech without requesting a recording`, async (t) => {
    const page = await setup(t);
    const media = [];
    page.on("request", req => {
      if (/\.mp3|lang-khai-dinh\/manifest/.test(req.url())) media.push(req.url());
    });
    await page.addInitScript((language) => {
      localStorage.setItem("hue-preferences", JSON.stringify({ state: { lang: language }, version: 0 }));
      window.SpeechSynthesisUtterance = class {};
      window.speechSynthesis.getVoices = () => [
        { lang: "en-US", voiceURI: "English" },
        { lang: "vi-VN", voiceURI: "Vietnamese" },
      ];
      window.speechSynthesis.speak = utterance => {
        window.spoken = { text: utterance.text, lang: utterance.lang, voice: utterance.voice?.voiceURI };
      };
    }, lang);
    await page.goto(`${origin}/tour?id=lang-khai-dinh.bi-dinh`);
    await page.waitForFunction(() => window.spoken);
    const spoken = await page.evaluate(() => window.spoken);
    assert.ok(spoken.lang.startsWith(lang), spoken.lang);
    assert.equal(spoken.voice, undefined);
    assert.match(spoken.text, lang === "vi" ? /lăng Khải Định/ : /Khải Định’s/);
    await page.locator('iframe[src^="https://www.google.com/maps/embed?"]').first().waitFor();
    await page.getByRole("button", { name: lang === "vi" ? "Bản đồ" : "Map", exact: true }).click();
    await page.locator('a[href="https://earth.google.com/web/search/16.3988917,107.5902193"]').waitFor();
    assert.deepEqual(media, []);
  });
}

test("Vietnamese narration still starts with only an English default voice", async (t) => {
  const page = await setup(t);
  await page.addInitScript(() => {
    window.speechSynthesis.getVoices = () => [{ lang: "en-US", voiceURI: "English" }];
    window.speechSynthesis.speak = utterance => { window.spoken = utterance.text; };
  });
  await page.goto(`${origin}/tour?id=duong-no.dinh-lang`);
  await page.waitForFunction(() => window.spoken, null, { timeout: 5000 });
  assert.match(await page.evaluate(() => window.spoken), /Phổ Lợi/);
});

test("new destinations appear in the shared passport and offer panoramas without a download", async (t) => {
  const page = await setup(t);
  await page.goto(origin);
  await page.getByLabel("360° Tham quan · Làng Dương Nỗ", { exact: true }).waitFor();
  assert.equal(await page.getByLabel(/Tải về.*Làng Dương Nỗ/).count(), 0);
  await page.goto(`${origin}/passport`);
  await page.getByText(/^1\/68 /).first().waitFor();
  await page.getByLabel("Cổng lăng và bậc cấp", { exact: true }).first().waitFor({ state: "attached" });
  await page.getByLabel("Nhà lưu niệm và lớp học", { exact: true }).first().waitFor({ state: "attached" });
  assert.equal(await page.getByLabel("Am Bà và Bến Đá").count(), 0);
});

test("gallery selection previews without camera access and uploads only on private save", async (t) => {
  const page = await setup(t);
  await page.context().clearPermissions();
  await page.addInitScript(() => {
    navigator.permissions.query = async () => ({ state: "denied" });
  });
  const uploads = [];
  page.on("request", req => {
    if (req.headers()["content-type"] === "image/jpeg") uploads.push(req);
  });
  await page.goto(`${origin}/photo/${story}`);
  const chooser = page.waitForEvent("filechooser");
  await page.getByRole("button", { name: /Chọn từ thư viện/ }).click();
  await (await chooser).setFiles("public/icon-192.png");
  const save = page.getByText("Lưu riêng vào hộ chiếu");
  await save.waitFor();
  assert.equal(uploads.length, 0);
  const upload = page.waitForRequest(req => req.headers()["content-type"] === "image/jpeg");
  await save.click();
  assert.equal((await upload).headers()["x-hue-consent"], undefined);
  assert.equal(uploads.length, 1);
});

test("guests can listen and practice without sending passport events", async (t) => {
  const page = await setup(t);
  const requests = [];
  page.on("request", req => {
    if (req.url().includes("/api/community")) requests.push(req.url());
  });
  await page.route("**/api/session", route => route.fulfill({ json: {} }));
  await page.addInitScript(() => {
    window.SpeechSynthesisUtterance = class {};
    window.speechSynthesis.speak = utterance => {
      window.finishSpeech = () => utterance.onend({});
      if (window.autoFinish) setTimeout(window.finishSpeech, 5);
    };
  });
  await page.goto(`${origin}/tour?id=lang-khai-dinh.bi-dinh`);
  await page.waitForFunction(() => !!window.finishSpeech);
  await page.getByLabel(/Nghe ít nhất 90%/).waitFor();
  await page.evaluate(() => { window.autoFinish = true; window.finishSpeech(); });
  await page.getByLabel("Làm bài kiểm tra", { exact: true }).click();
  await page.getByText(/Luyện tập/).first().waitFor();
  for (let i = 0; i < 3; i++) {
    await page.getByText("A", { exact: true }).click();
    await page.getByText(i === 2 ? "Hoàn thành" : "Câu tiếp theo", { exact: true }).click();
  }
  await page.getByText("Số câu đúng", { exact: true }).waitFor();
  assert.deepEqual(requests, []);
  assert.equal(await page.evaluate(() => Object.keys(localStorage).some(k => k.startsWith("hue.pending."))), false);
  await page.goto(origin + "/route");
  await page.getByText("GPS thật", { exact: true }).first().waitFor();
  await page.goto(origin + "/passport");
  await page.getByLabel("Email", { exact: true }).waitFor();
});

test("guest account icon opens passport sign-in and keeps email across steps", async (t) => {
  const page = await setup(t);
  await page.route("**/api/session", route => route.fulfill({ json: { google: true } }));
  await page.goto(origin);
  const button = name => page.getByRole("button", { name, exact: true });
  await button("Tài khoản").click();
  await page.getByLabel("Email", { exact: true }).fill("student@example.org");
  const checkFocus = async label => {
    const field = page.getByLabel(label, { exact: true });
    await field.focus();
    await page.waitForFunction(el => getComputedStyle(el).borderBottomColor === "rgb(157, 52, 45)", await field.elementHandle());
    assert.equal(await field.evaluate(el => getComputedStyle(el).outlineStyle), "none");
  };
  await checkFocus("Email");
  await button("Đăng ký").click();
  await checkFocus("Mật khẩu");
  assert.equal(await page.getByLabel("Email", { exact: true }).inputValue(), "student@example.org");
  await button("Đăng nhập").click();
  assert.equal(await button("Quên mật khẩu").count(), 0);
  await button("Tiếp tục với Google").waitFor();
});

test("profile links to earned passport stamps", async (t) => {
  const page = await setup(t);
  await page.goto(origin);
  await page.getByRole("button", { name: "Tài khoản", exact: true }).click();
  await page.getByRole("button", { name: "Đăng xuất" }).waitFor();
  const chooser = page.waitForEvent("filechooser");
  await page.getByRole("button", { name: "Chọn ảnh đại diện" }).click();
  await (await chooser).setFiles("public/icon-192.png");
  await page.getByRole("button", { name: "Xóa ảnh đại diện" }).click();
  await page.getByRole("button", { name: "Chọn ảnh đại diện" }).waitFor();
  await page.getByRole("button", { name: "Xem hộ chiếu", exact: true }).click();
  await page.waitForURL("**/passport");
});

test("verified reload paints the saved passport before revalidation and coalesces focus", async t => {
  const page = await setup(t);
  let reads = 0;
  let resume;
  const blocked = new Promise(resolve => { resume = resolve; });
  await page.route("**/api/community", async route => {
    if (route.request().postDataJSON().action === "passport" && ++reads === 2) await blocked;
    await route.fallback();
  });
  await page.goto(origin + "/settings");
  const profile = page.getByText("Hành trình của tôi", { exact: true });
  await profile.waitFor();
  try {
    await page.reload();
    await profile.waitFor({ timeout: 2500 });
    assert.equal(reads, 2);
    await page.evaluate(() => {
      for (let i = 0; i < 5; i++) window.dispatchEvent(new Event("focus"));
    });
    await page.waitForTimeout(150);
    assert.equal(reads, 2);
  } finally {
    resume();
  }
});

test("private avatar survives reload, refresh respects a nickname draft and logout clears caches", async t => {
  const page = await setup(t);
  let reads = 0;
  let nickname = "Lan";
  const uri = "data:image/png;base64," + require("node:fs").readFileSync("public/icon-192.png").toString("base64");
  await page.route("**/api/community", route => {
    if (route.request().postDataJSON().action === "avatar") {
      reads++;
      return route.fulfill({ json: { uri } });
    }
    return route.fulfill({ json: {
      nickname, avatarId: "portrait", generation: "scope", stamps: {},
      explored: [], visited: [], attempts: 0, listenedStopIds: [],
    } });
  });
  await page.goto(origin + "/settings");
  const photo = page.locator('img[src^="data:image/png;base64,"]').first();
  await photo.waitFor();
  assert.equal(reads, 1);
  nickname = "Minh";
  await page.reload();
  await photo.waitFor();
  await page.getByText("Minh", { exact: true }).waitFor();
  assert.equal(reads, 1);
  const input = page.getByLabel("Biệt danh (không bắt buộc)", { exact: true });
  await input.fill("Draft");
  nickname = "New name";
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await page.waitForFunction(() => localStorage.getItem("hue.passport.v1")?.includes("New name"));
  assert.equal(await input.inputValue(), "Draft");
  await page.route("**/api/session", r => r.fulfill({ json: {} }));
  await page.getByRole("button", { name: "Đăng xuất" }).click();
  await page.waitForURL(origin + "/");
  assert.equal(await page.evaluate(() => localStorage.getItem("hue.passport.v1")), null);
  await page.waitForFunction(async () => !(await indexedDB.databases()).some(d => d.name === "hue-private-scope"));
});

test("another verified user cannot see a previous passport while their own loads", async t => {
  const page = await setup(t);
  await page.goto(origin + "/settings");
  const profile = page.getByText("Hành trình của tôi", { exact: true });
  await profile.waitFor();
  await page.route("**/api/session", r => r.fulfill({json: {member:{id:"other",expires:Date.now()+60000}}}));
  await page.route("**/api/community", r => r.abort());
  await page.reload();
  await page.getByText(/Chưa kết nối được/).waitFor();
  assert.equal(await profile.count(), 0);
});

test("a slow valid session never shows a login prompt", async (t) => {
  const page = await setup(t);
  let resume;
  const wait = new Promise((resolve) => {
    resume = resolve;
  });
  await page.route("**/api/session", async (route) => {
    await wait;
    await route.fallback();
  });
  await page.goto(origin);
  await page.getByText("HUE GUIDE", { exact: true }).first().waitFor();
  const login = await page.getByText(/Đăng nhập/).count();
  resume();
  await page.getByLabel("Tài khoản", { exact: true }).waitFor();
  assert.equal(login, 0);
});

test("a failed session check recovers when connectivity returns", async (t) => {
  const page = await setup(t);
  await page.route("**/api/session", (route) => route.abort(), { times: 1 });
  await page.goto(origin);
  await page.getByText("HUE GUIDE", { exact: true }).first().waitFor();
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await page.getByLabel("Tài khoản", { exact: true }).waitFor();
});

test("a network outage on a protected page is not a sign-out", async (t) => {
  const page = await setup(t);
  await page.route("**/api/session", (route) => route.abort(), { times: 1 });
  await page.goto(`${origin}/gallery/${story}`);
  await page.getByText(/Chưa kết nối được/).waitFor();
  assert.equal(await page.getByLabel("Email").count(), 0);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await page.getByText(/7 bạn đã nhận dấu/).waitFor();
});

test("swiping the postcard turns the page", async (t) => {
  const page = await setup(t);
  await page.goto(`${origin}/gallery/${story}`);
  await page.getByText("1 / 2", { exact: true }).waitFor();
  const client = await page.context().newCDPSession(page);
  for (const [type, x] of [
    ["touchStart", 270],
    ["touchMove", 110],
    ["touchEnd", 0],
  ]) {
    await client.send("Input.dispatchTouchEvent", { type, touchPoints: x ? [{ x, y: 320 }] : [] });
  }
  await page.getByText("2 / 2", { exact: true }).waitFor();
});

for (const submit of [true, false]) {
  test(`camera: save ${submit ? "and share immediately" : "privately then share"}`, async (t) => {
    const page = await setup(t);
    await page.addInitScript(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        const canvas = document.createElement("canvas");
        canvas.getContext("2d").fillRect(0, 0, 300, 150);
        return canvas.captureStream(5);
      };
    });
    await page.goto(`${origin}/photo/${story}`);
    await page.waitForFunction(() => document.querySelector("video")?.readyState >= 2);
    await page.getByRole("button", { name: "Chụp ảnh kỷ niệm", exact: true }).click();
    const save = page.getByText("Lưu riêng vào hộ chiếu");
    await save.waitFor();
    const shareNow = page.getByText(/^Lưu và chia sẻ ngay$/i);
    assert.equal(await shareNow.count(), 1);
    assert.equal(await page.getByText(/gửi duyệt/i).count(), 0);
    const upload = page.waitForRequest((req) => req.headers()["content-type"] === "image/jpeg");
    await (submit ? shareNow : save).click();
    assert.equal(
      (await upload).headers()["x-hue-consent"],
      submit ? "instant" : undefined,
    );
    await page
      .getByText(submit ? /Đang chia sẻ với/ : /Chỉ bạn thấy/)
      .waitFor();
    if (!submit) {
      await page.getByText("Chia sẻ ảnh", { exact: true }).click();
      const share = page.waitForRequest((req) => req.postData()?.includes('"action":"share"'));
      await page.getByText("Chia sẻ ngay", { exact: true }).click();
      assert.equal((await share).postDataJSON().consent, "instant");
      await page.getByText(/Đang chia sẻ với/).waitFor();
    }
  });
}

test("returning to a recently viewed community photo reuses its bytes", async t => {
  const page = await setup(t);
  const reads = [];
  page.on("request", req => {
    if (req.url().endsWith("/api/souvenir")) reads.push(req.postDataJSON().revision);
  });
  await page.goto(origin + "/gallery/" + story);
  const photo = page.locator('img[src^="blob:"]').first();
  await photo.waitFor();
  await page.getByLabel("Trang sau").click();
  await page.getByText("2 / 2", { exact: true }).waitFor();
  await photo.waitFor();
  await page.getByLabel("Trang trước").click();
  await page.getByText("1 / 2", { exact: true }).waitFor();
  await photo.waitFor();
  assert.deepEqual(reads, ["one", "two"]);
});

test("an earned stamp without a photo opens the full gallery and counts toward its students", async (t) => {
  const page = await setup(t);
  await page.goto(`${origin}/stop/${story}`);
  await page.getByLabel("Huế qua mắt chúng mình").first().click();
  await page.getByText(/7 bạn đã nhận dấu · 2 ảnh chia sẻ/).waitFor();
  assert.equal(new URL(page.url()).pathname, `/gallery/${story}`);
  const next = page.getByLabel("Trang sau");
  await next.click();
  await page.getByText("2 / 2", { exact: true }).waitFor();
  await page.getByText("Thêm ảnh kỷ niệm", { exact: true }).last().click();
  await page.waitForURL("**/photo/*");
});
