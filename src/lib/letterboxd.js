// Server only. The films Callum has logged on Letterboxd, newest first, from the feed that every profile
// there has. It holds the last few dozen things at most, with a poster and a rating for each.

import { DIARY } from "@/components/About/addresses";
import saved from "@/components/About/films.json";

// Twice a day is plenty. The page is made again when this is up, not on every visit.
const REVALIDATE_SECONDS = 60 * 60 * 12;
// With fewer than this there isn't a row of them.
const ENOUGH = 5;

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = text =>
  text.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (all, number, hex, name) =>
    number || hex
      ? String.fromCodePoint(number ? Number(number) : parseInt(hex, 16))
      : (NAMED[name] ?? all)
  );

function read(feed) {
  const films = new Map();
  for (const [, item] of feed.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const find = tag => item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1].trim();
    const title = find("letterboxd:filmTitle");
    const poster = item.match(/<img src="(https:\/\/a\.ltrbxd\.com\/resized\/[^"]+)"/)?.[1];
    // Lists are in there too, and they have neither. A film watched twice is only shown once.
    if (!title || !poster || films.has(title)) continue;
    films.set(title, {
      title: decode(title),
      poster: decode(poster),
      rating: Number(find("letterboxd:memberRating")) || null,
    });
  }
  return [...films.values()];
}

/** The latest films. If Letterboxd can't be reached it's the ones in films.json, so there are always some. */
export async function getFilms() {
  try {
    const answer = await fetch(`${DIARY}rss/`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!answer.ok) return saved;
    const films = read(await answer.text());
    return films.length >= ENOUGH ? films : saved;
  } catch {
    return saved;
  }
}
