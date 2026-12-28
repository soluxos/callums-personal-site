import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FOLDER = join(process.cwd(), "src/posts");
// Drafts are only for whoever's running the site on their own computer.
const DRAFTS = process.env.NODE_ENV !== "production";
const WORDS_A_MINUTE = 230;

const inWords = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });

/** The lines between the two `---` at the top, and everything under them. */
function split(file, source) {
  const parts = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);
  if (!parts) throw new Error(`src/posts/${file} needs a title and a date between two --- lines.`);
  const details = {};
  for (const line of parts[1].split(/\r?\n/)) {
    const [, name, value] = line.match(/^(\w+):\s*(.*?)\s*$/) ?? [];
    if (name) details[name] = value.replace(/^(["'])(.*)\1$/, "$2");
  }
  return [details, parts[2]];
}

function read(file) {
  const [{ title, date, summary, draft }, body] = split(
    file,
    readFileSync(join(FOLDER, file), "utf8")
  );
  const day = new Date(`${date}T00:00:00Z`);
  if (!title) throw new Error(`src/posts/${file} needs a title.`);
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || Number.isNaN(day.getTime())) {
    throw new Error(`src/posts/${file} needs a date, written like 2026-12-28.`);
  }
  return {
    slug: file.replace(/\.md$/, ""),
    title,
    date,
    day: inWords.format(day),
    summary,
    draft: draft === "true",
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / WORDS_A_MINUTE)),
    body,
  };
}

/** Every post, newest first. One is a Markdown file in `src/posts`, and its name is its address. */
export function getPosts() {
  return readdirSync(FOLDER)
    .filter(file => file.endsWith(".md"))
    .map(read)
    .filter(({ draft }) => DRAFTS || !draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}
