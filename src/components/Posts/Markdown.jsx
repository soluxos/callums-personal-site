import Image from "next/image";
import Link from "next/link";
import { join } from "node:path";
import sharp from "sharp";
import { Away } from "@/components/CaseStudy/CaseStudy";
import styles from "./Posts.module.css";

/*
 * The parts of Markdown that a post needs: headings, lists, quotes, code, pictures, links, bold and
 * italics. It makes elements, never HTML, so nothing in a post can break the page round it.
 */

const FENCE = /^```\s*(\S*)\s*$/;
const HEADING = /^(#{1,4})\s+(.+?)\s*#*\s*$/;
const RULE = /^(?:-{3,}|\*{3,})\s*$/;
const PICTURE = /^!\[(.*?)\]\((\S+?)(?:\s+"(.*)")?\)\s*$/;
const ITEM = /^(\s*)(?:[-*+]|(\d+)[.)])\s+/;
const QUOTE = /^>\s?/;

const isBlank = line => !line?.trim();
const starts = line => [FENCE, HEADING, RULE, PICTURE, ITEM, QUOTE].some(kind => kind.test(line));

/** A list, from `at`. What's indented under an item is part of it, so lists can go inside lists. */
function list(lines, at) {
  const [, indent, number] = lines[at].match(ITEM);
  const items = [];
  let inset = 0;
  for (; at < lines.length; at++) {
    const line = lines[at];
    const item = line.match(ITEM);
    if (item && item[1].length <= indent.length) {
      if (item[1].length < indent.length || Boolean(item[2]) !== Boolean(number)) break;
      inset = item[0].length;
      items.push([line.slice(inset)]);
    } else if (isBlank(line)) {
      const next = lines.slice(at).find(line => !isBlank(line));
      if (!next || (!next.startsWith(`${indent} `) && !ITEM.test(next))) break;
      items.at(-1).push("");
    } else if (/^\s/.test(line)) {
      items.at(-1).push(line.replace(new RegExp(`^\\s{0,${inset}}`), ""));
    } else if (starts(line) || isBlank(lines[at - 1])) {
      break;
    } else {
      items.at(-1).push(line);
    }
  }
  return [{ kind: "list", from: number && Number(number), items: items.map(parse) }, at];
}

/** What's in a post, a block at a time. */
function parse(lines) {
  const blocks = [];
  let at = 0;
  const take = until => {
    const from = at;
    while (at < lines.length && !until(lines[at])) at++;
    return lines.slice(from, at);
  };
  while (at < lines.length) {
    const line = lines[at];
    if (isBlank(line) || RULE.test(line)) {
      if (!isBlank(line)) blocks.push({ kind: "rule" });
      at++;
    } else if (FENCE.test(line)) {
      at++;
      blocks.push({ kind: "code", text: take(line => FENCE.test(line)).join("\n") });
      at++;
    } else if (HEADING.test(line)) {
      const [, marks, text] = line.match(HEADING);
      blocks.push({ kind: "heading", level: marks.length > 2 ? 3 : 2, text });
      at++;
    } else if (PICTURE.test(line)) {
      const [, alt, src, caption] = line.match(PICTURE);
      blocks.push({ kind: "picture", alt, src, caption });
      at++;
    } else if (QUOTE.test(line)) {
      const quoted = take(line => !QUOTE.test(line));
      blocks.push({ kind: "quote", blocks: parse(quoted.map(line => line.replace(QUOTE, ""))) });
    } else if (ITEM.test(line)) {
      const [block, after] = list(lines, at);
      blocks.push(block);
      at = after;
    } else {
      const first = at++;
      take(line => isBlank(line) || starts(line));
      blocks.push({ kind: "text", text: lines.slice(first, at).join(" ") });
    }
  }
  return blocks;
}

/** Typed quotes and dots become proper ones, everywhere but in code and addresses. */
function typeset(text) {
  return text
    .split(/(`[^`]*`|\]\([^)]*\)|<https?:[^>]*>)/)
    .map((part, index, parts) => {
      if (index % 2) return part;
      const before = parts.slice(0, index).join("");
      return part.replace(/["']|\.\.\./g, (mark, place) => {
        if (mark === "...") return "…";
        const last = (before + part.slice(0, place)).replace(/[*_[]+$/, "").at(-1);
        const opens = !last || /[\s(“‘–/-]/.test(last);
        return mark === '"' ? (opens ? "“" : "”") : opens ? "‘" : "’";
      });
    })
    .join("");
}

const INLINE =
  /\\([\\`*_[\]()#>!.-])|`([^`]+)`|\*\*(.+?)\*\*|(?<![\w*])([*_])(?=\S)(.+?)(?<=\S)\4(?![\w*])|\[([^\]]+)\]\(([^)\s]+)\)|<(https?:[^>\s]+)>/g;

// As much as there's room for on a card.
const LETTERS = 250;

/** The first few paragraphs of a post, as plain words. It stops part of the way through one, at a word. */
export function getOpening(body) {
  const plain = parse(body.split(/\r?\n/))
    .filter(({ kind }) => kind === "text")
    .map(({ text }) =>
      typeset(text).replace(
        INLINE,
        (all, escaped, code, bold, mark, italic, label, href, address) =>
          escaped ?? code ?? bold ?? italic ?? label ?? address
      )
    );
  const opening = [];
  let left = LETTERS;
  for (const text of plain) {
    if (left < 40) break;
    opening.push(text.length > left ? text.slice(0, text.lastIndexOf(" ", left)) : text);
    left -= text.length;
  }
  return opening;
}

function inline(text) {
  const parts = [];
  let from = 0;
  for (const found of text.matchAll(INLINE)) {
    const [all, escaped, code, bold, , italic, label, href, address] = found;
    const key = found.index;
    if (key > from) parts.push(text.slice(from, key));
    from = key + all.length;
    if (escaped) parts.push(escaped);
    else if (code) parts.push(<code key={key}>{code}</code>);
    else if (bold) parts.push(<strong key={key}>{inline(bold)}</strong>);
    else if (italic) parts.push(<em key={key}>{inline(italic)}</em>);
    else if (address) {
      parts.push(
        <Away key={key} href={address}>
          {address.replace(/^https?:\/\/(www\.)?|\/$/g, "")}
        </Away>
      );
    } else if (/^[/#]/.test(href)) {
      parts.push(
        <Link key={key} href={href} className={styles.link}>
          {inline(label)}
        </Link>
      );
    } else {
      parts.push(
        <Away key={key} href={href}>
          {inline(label)}
        </Away>
      );
    }
  }
  if (from < text.length) parts.push(text.slice(from));
  return parts;
}

// How wide the column is, as in Posts.module.css, and how tall a picture gets in it.
const COLUMN = 544;
const TALLEST = 640;

const words = text => inline(typeset(text));
const address = text =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * A picture, as wide as the text. One that's too small for that, or too tall for a screen, is in the middle
 * of a grey card instead. Just a name means it's in `public/images/posts/<slug>`.
 */
async function Picture({ slug, src, alt, caption }) {
  const path = src.startsWith("/") ? src : `/images/posts/${slug}/${src}`;
  const { width, height, orientation } = await sharp(join(process.cwd(), "public", path))
    .metadata()
    .catch(() => {
      throw new Error(`${slug}.md has a picture that isn’t there: public${path}`);
    });
  const [across, down] = orientation >= 5 ? [height, width] : [width, height];
  // A pixel and a half to each of the screen's, at the least.
  const size = Math.round(Math.min(across / 1.5, (TALLEST * across) / down));
  return (
    <figure>
      <div>
        <Image
          src={path}
          alt={alt}
          width={across}
          height={down}
          quality={90}
          sizes={`(width < ${COLUMN + 32}px) calc(100vw - 32px), ${Math.min(size, COLUMN)}px`}
          style={{ width: size }}
        />
      </div>
      {caption ? <figcaption>{words(caption)}</figcaption> : null}
    </figure>
  );
}

function Block({ slug, block }) {
  const { kind, text } = block;
  if (kind === "heading") {
    const Heading = `h${block.level}`;
    return <Heading id={address(text)}>{words(text)}</Heading>;
  }
  if (kind === "text") return <p>{words(text)}</p>;
  if (kind === "rule") return <hr />;
  if (kind === "picture") return <Picture slug={slug} {...block} />;
  if (kind === "code") {
    return (
      // It scrolls sideways, so the keyboard has to be able to reach it.
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
    );
  }
  if (kind === "quote") {
    return (
      <blockquote>
        <Blocks slug={slug} blocks={block.blocks} />
      </blockquote>
    );
  }
  const List = block.from ? "ol" : "ul";
  return (
    <List start={block.from > 1 ? block.from : undefined}>
      {block.items.map((item, index) => (
        <li key={index}>
          <Blocks slug={slug} blocks={item} />
        </li>
      ))}
    </List>
  );
}

const Blocks = ({ slug, blocks }) =>
  blocks.map((block, index) => <Block key={index} slug={slug} block={block} />);

export default function Markdown({ slug, children }) {
  return (
    <div className={styles.body}>
      <Blocks slug={slug} blocks={parse(children.split(/\r?\n/))} />
    </div>
  );
}
