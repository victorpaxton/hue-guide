/**
 * Fetch the text behind every `sources` entry and stage it for the classmates'
 * discussion.
 *
 *   npm run build-references
 *
 * Writes `data/references/<routeId>.ts`, keyed by source URL so an article
 * cited by seven stops is stored once rather than seven times.
 *
 * **Why fetch at build time rather than passing the URL to the model.** The
 * discussion endpoint is a plain chat completion with no browsing, so a URL
 * arrives as a string of characters the model cannot open. Handing it one
 * invites an answer drawn from whatever it remembers of that page — claims that
 * would look sourced, under a heading naming the source, that nobody checked.
 * Fetching here means the text in the prompt is the text on the page, and it is
 * in the repository where it can be reviewed and diffed like any other content.
 *
 * Wikipedia goes through the extracts API, which returns clean plain text.
 * Everything else is ordinary HTML and gets a crude tag strip — good enough to
 * ground a discussion, not good enough to trust unread, which is why the run
 * prints what it got from each host.
 *
 * Licence: the Wikipedia articles are CC BY-SA. The app already shows each
 * stop's source titles on screen; anything built on this text inherits that
 * obligation.
 *
 * Relative imports, not `@/` — this runs in bare Node. See `simulate-walk.ts`.
 */
import * as fs from "fs";
import * as path from "path";

import { routes } from "../data/routes";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "data", "references");

/**
 * Per-source ceiling.
 *
 * Generous here because the request-time filter in `lib/discussion.ts` picks
 * the paragraphs that match a stop and discards the rest — this only has to
 * avoid committing a novel to the repository.
 */
const MAX_CHARS = 12000;

const UA = "hue-guide/1.0 (heritage walking guide; sources fetched for grounding)";

interface Fetched {
  url: string;
  title: string;
  text: string;
  via: "wikipedia" | "html";
}

/** `https://vi.wikipedia.org/wiki/Lăng_Tự_Đức` -> plain text of the article. */
async function fetchWikipedia(url: URL): Promise<string> {
  const title = decodeURIComponent(url.pathname.replace(/^\/wiki\//, ""));
  const api = new URL(`https://${url.host}/w/api.php`);
  api.search = new URLSearchParams({
    action: "query",
    prop: "extracts",
    explaintext: "1",
    format: "json",
    formatversion: "2",
    redirects: "1",
    titles: title,
  }).toString();

  const response = await fetch(api, { headers: { "User-Agent": UA } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const body = (await response.json()) as { query?: { pages?: { extract?: string }[] } };
  const extract = body.query?.pages?.[0]?.extract;
  if (!extract) throw new Error("no extract");
  return extract;
}

/**
 * Crude readable-text extraction.
 *
 * Drops the parts of a page that are never prose — script, style, nav, header,
 * footer — then strips the remaining tags. Tourism blogs still leave menu
 * fragments behind; the request-time filter mostly discards them, because a
 * navigation list does not contain a stop's facts.
 */
function htmlToText(html: string): string {
  return html
    .replace(/<(script|style|noscript|svg|nav|header|footer|form)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<\/(p|div|section|article|li|h[1-6]|tr)>/gi, "\n\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}

async function fetchSource(url: string, title: string): Promise<Fetched> {
  const parsed = new URL(url);
  const wiki = parsed.host.endsWith("wikipedia.org");

  const text = wiki
    ? await fetchWikipedia(parsed)
    : htmlToText(
        await (async () => {
          const response = await fetch(url, { headers: { "User-Agent": UA } });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          return response.text();
        })()
      );

  return { url, title, text: text.slice(0, MAX_CHARS), via: wiki ? "wikipedia" : "html" };
}

async function main(): Promise<void> {
  fs.mkdirSync(OUT, { recursive: true });

  const failures: string[] = [];
  let grandTotal = 0;

  for (const route of routes) {
    const seen = new Map<string, string>();
    for (const stop of route.stops) {
      for (const source of stop.sources) if (!seen.has(source.url)) seen.set(source.url, source.title);
    }

    const collected: Fetched[] = [];
    for (const [url, title] of seen) {
      try {
        const fetched = await fetchSource(url, title);
        // A page that yielded almost nothing is a failed scrape wearing a 200,
        // and shipping it would put navigation crumbs in the prompt.
        if (fetched.text.length < 400) throw new Error(`only ${fetched.text.length} chars`);
        collected.push(fetched);
        console.log(
          `  ${route.id.padEnd(16)} ${fetched.via.padEnd(9)} ${String(fetched.text.length).padStart(6)}  ${new URL(url).host}`
        );
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        failures.push(`${new URL(url).host} — ${reason}\n      ${url}`);
      }
    }

    const body = collected
      .map((entry) => `  ${JSON.stringify(entry.url)}: ${JSON.stringify(entry.text)},`)
      .join("\n");

    fs.writeFileSync(
      path.join(OUT, `${route.id}.ts`),
      `/**\n * Source text for ${route.id}, fetched by \`npm run build-references\`.\n *\n * Generated — do not edit by hand. Keyed by the URL in each stop's \`sources\`.\n */\nexport const references: Record<string, string> = {\n${body}\n};\n`,
      "utf8"
    );

    grandTotal += collected.reduce((sum, entry) => sum + entry.text.length, 0);
  }

  const index = routes
    .map((route) => `import { references as ${camel(route.id)} } from "./${route.id}";`)
    .join("\n");

  fs.writeFileSync(
    path.join(OUT, "index.ts"),
    `/**\n * Every fetched source, merged and keyed by URL.\n *\n * Generated by \`npm run build-references\` — do not edit by hand.\n */\n${index}\n\nexport const references: Record<string, string> = {\n${routes
      .map((route) => `  ...${camel(route.id)},`)
      .join("\n")}\n};\n`,
    "utf8"
  );

  console.log(`\nStaged ${(grandTotal / 1024).toFixed(0)} KB of source text into data/references/`);

  if (failures.length) {
    console.log(`\nCould not fetch ${failures.length}:\n  - ${failures.join("\n  - ")}`);
  }
}

function camel(routeId: string): string {
  return routeId.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
}

void main();
