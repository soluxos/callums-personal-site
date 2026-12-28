/*
 * The websites in "Then over 1,000 websites", all invented and all belonging to one invented company.
 * Each is drawn 300 by 396 of its own pixels, and keeps its parts in the same places before, during
 * and after. The one in front is real (Migration.jsx); this draws the hundreds behind it.
 */

export const SITE = { width: 300, height: 396 };
export const CELL = { width: 320, height: 416 };

/** A name, a headline and a photo each. */
export const SITES = [
  ["Sleep Well", "Rest easier tonight", "sky"],
  ["Skin Deep", "Get to know your skin", "lily"],
  ["Hay Fever Map", "What’s in the air today", "azalea"],
  ["Investors", "Results and reports", "facade"],
  ["Pharmacists", "Guides for your counter", "city"],
  ["Healthy Backs", "Stretches for your back", "lane"],
  ["Our Labs", "Where the work happens", "tower"],
  ["Nurses’ Hub", "Notes for your next shift", "terrace"],
  ["Travel Health", "Before you set off", "marsh"],
  ["Winter Colds", "Stay in and keep warm", "brick"],
  ["Food First", "Easy meals that are good for you", "cows"],
  ["Open Air", "Walks near you", "field"],
  ["Careers", "Come and work with us", "tower"],
  ["Allergy Diary", "Spot the pattern", "flowers"],
  ["First Aid", "What to do first", "hollow"],
  ["Quiet Minds", "Take a moment", "lily"],
  ["Clinics", "Find one near you", "terrace"],
  ["Family Health", "For every age", "field"],
  ["Spring Guide", "It’s nearly here", "azalea"],
  ["Suppliers", "Working with us", "city"],
];
export const PHOTOS = [...new Set(SITES.map(([, , photo]) => photo))];
export const LINKS = ["Home", "About us", "Advice", "News", "Contact"];
export const WORDS = "Read our guides, or find somewhere near you that can help.";

/**
 * Four ideas of what a website looks like. `at` is where each part goes (left, top, width, height);
 * the rest is how it looked before anyone rebuilt it.
 */
export const LOOKS = [
  {
    at: {
      head: [0, 0, 300, 48],
      nav: [0, 48, 84, 348],
      picture: [94, 58, 196, 134],
      title: [94, 206, 196, 56],
      words: [94, 272, 196, 62],
      action: [94, 346, 112, 36],
    },
    face: "Verdana, Geneva, sans-serif",
    ground: "#ffffff",
    ink: "#333333",
    head: ["#3f79ba", "#ffffff"],
    nav: ["#d6e3f2", "#2c62a0"],
    title: ["#2c62a0", 18, 700],
    action: ["#f29b27", "#5c3300", 5],
  },
  {
    at: {
      head: [0, 0, 300, 62],
      picture: [16, 76, 268, 142],
      title: [16, 228, 268, 34],
      words: [16, 266, 160, 70],
      action: [16, 346, 112, 34],
      nav: [190, 266, 94, 114],
    },
    face: "Georgia, serif",
    ground: "#f5efdc",
    ink: "#40321f",
    head: ["#7a1d1d", "#f5efdc"],
    nav: ["#e6d9b4", "#7a1d1d"],
    title: ["#7a1d1d", 23, 400],
    action: ["#d9c68f", "#40321f", 0],
  },
  {
    at: {
      head: [0, 0, 300, 52],
      nav: [0, 52, 300, 30],
      title: [16, 94, 268, 60],
      picture: [16, 162, 156, 150],
      words: [182, 162, 102, 150],
      action: [16, 326, 268, 50],
    },
    face: "'Trebuchet MS', sans-serif",
    ground: "#e6f0d8",
    ink: "#2f4a17",
    head: ["#4f7a1f", "#ffffff"],
    nav: ["#8dba3b", "#ffffff"],
    title: ["#3d6412", 27, 700],
    action: ["#f7d417", "#2f4a17", 25],
  },
  {
    at: {
      head: [0, 0, 300, 46],
      picture: [0, 46, 300, 208],
      title: [16, 184, 268, 60],
      words: [16, 268, 268, 56],
      action: [16, 338, 122, 40],
      nav: [150, 338, 134, 40],
    },
    face: "Arial, Helvetica, sans-serif",
    ground: "#000000",
    ink: "#dddddd",
    head: ["#1a1a1a", "#ffcc00"],
    nav: ["#2b2b2b", "#ffcc00"],
    title: ["#ffcc00", 25, 700],
    action: ["#cc0000", "#ffffff", 0],
  },
];

/** The one brand they all end up with, on whichever of its grounds: ground, headline, text. */
export const TONES = [
  ["#3c1238", "#ffb27d", "#fff4ea"],
  ["#ffb27d", "#3c1238", "#3c1238"],
  ["#fff4ea", "#3c1238", "#5d2256"],
  ["#74306b", "#ffd9bd", "#fff4ea"],
];

const HOLDS = "#fec231";
const CONTENT = "#0e68a7";
export const TYPES = {
  head: "container",
  nav: "row",
  picture: "image",
  title: "heading",
  words: "paragraph",
  action: "button",
};

/** How round a rebuilt site's corners are. */
const LEAF = 42;

/** The nth site that's looked at. They go through every look in turn. */
export const siteOf = n => {
  const index = n % SITES.length;
  const [name, title, photo] = SITES[index];
  return { key: index, name, title, photo, look: n % LOOKS.length, tone: (3 * n) % TONES.length };
};

/* Drawing ------------------------------------------------------------------ */

function leaf(ctx, [x, y, w, h], round) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, [0, round, 0, round]);
}

function cover(ctx, image, [x, y, w, h]) {
  if (!image) return;
  const by = Math.max(w / image.width, h / image.height);
  const [wide, tall] = [w / by, h / by];
  const across = (image.width - wide) / 2;
  const down = (image.height - tall) / 2;
  ctx.drawImage(image, across, down, wide, tall, x, y, w, h);
}

/** Where text breaks. Measuring it is slow, and it's always the same, so it's only done once. */
const broken = new Map();
function lines(ctx, text, width) {
  const key = `${ctx.font}/${width}/${text}`;
  if (broken.has(key)) return broken.get(key);
  const all = [];
  let line = "";
  for (const word of text.split(" ")) {
    const longer = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(longer).width > width) {
      all.push(line);
      line = word;
    } else line = longer;
  }
  all.push(line);
  broken.set(key, all);
  return all;
}

/** Text in as many lines as it takes, as long as they fit. */
function write(ctx, text, [x, y, w, h], size, leading) {
  lines(ctx, text, w).forEach((line, index) => {
    const top = y + index * size * leading;
    if (!index || top + size <= y + h + 1) ctx.fillText(line, x, top + size * 0.86);
  });
}

function drawOld(ctx, { look, name, title, image }, fine) {
  const { at, face, ground, ink, head, nav, title: heading, action } = LOOKS[look];
  const fill = (colour, [x, y, w, h]) => {
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, w, h);
  };
  fill(ground, [0, 0, SITE.width, SITE.height]);
  fill(head[0], at.head);
  fill(nav[0], at.nav);
  cover(ctx, image, at.picture);
  ctx.fillStyle = action[0];
  ctx.beginPath();
  ctx.roundRect(...at.action, action[2]);
  ctx.fill();

  ctx.fillStyle = head[1];
  ctx.font = `700 20px ${face}`;
  ctx.fillText(name, 14, at.head[3] / 2 + 7);
  ctx.fillStyle = heading[0];
  ctx.font = `${heading[2]} ${heading[1]}px ${face}`;
  write(ctx, title, at.title, heading[1], 1.15);
  ctx.fillStyle = ink;
  if (fine) {
    ctx.font = `10.5px ${face}`;
    write(ctx, WORDS, at.words, 10.5, 1.45);
  } else {
    for (let y = 4; y < at.words[3] - 8; y += 15) {
      ctx.fillRect(at.words[0], at.words[1] + y, at.words[2] * (y > 40 ? 0.6 : 0.95), 4);
    }
  }
}

function drawBoxes(ctx, { look }, fine) {
  const { at } = LOOKS[look];
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, SITE.width, SITE.height);
  for (const [part, [x, y, w, h]] of Object.entries(at)) {
    ctx.fillStyle = "#8fa6b8";
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 5, y + 5, w - 10, h - 10);
    ctx.fillStyle = part === "head" || part === "nav" ? HOLDS : CONTENT;
    ctx.fillRect(x + 3, y + 3, fine ? 32 : 58, Math.min(h - 6, fine ? 29 : 44));
  }
}

function drawNew(ctx, { look, tone, name, title, image, face }, fine) {
  const { at } = LOOKS[look];
  const [ground, lead, body] = TONES[tone];
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, SITE.width, SITE.height);
  ctx.save();
  leaf(ctx, at.picture, LEAF);
  ctx.clip();
  cover(ctx, image, at.picture);
  if (look === 3) {
    // Its headline is on the photo, which needs something darker behind it.
    const [, top, , tall] = at.picture;
    const shade = ctx.createLinearGradient(0, top + tall * 0.35, 0, top + tall);
    shade.addColorStop(0, "rgb(60 18 56 / 0)");
    shade.addColorStop(1, "rgb(60 18 56 / 0.85)");
    ctx.fillStyle = shade;
    ctx.fillRect(...at.picture);
  }
  ctx.restore();
  ctx.fillStyle = lead;
  leaf(ctx, at.action, 14);
  ctx.fill();

  ctx.fillStyle = body;
  ctx.font = `700 20px ${face}`;
  ctx.fillText(name, 14, at.head[3] / 2 + 7);
  ctx.fillStyle = look === 3 ? "#ffffff" : lead;
  ctx.font = `600 26px ${face}`;
  write(ctx, title, at.title, 26, 1);
  ctx.fillStyle = body;
  if (fine) {
    ctx.font = `500 10.5px ${face}`;
    write(ctx, WORDS, at.words, 10.5, 1.45);
  } else {
    for (let y = 4; y < at.words[3] - 8; y += 15) {
      ctx.fillRect(at.words[0], at.words[1] + y, at.words[2] * (y > 40 ? 0.6 : 0.95), 4);
    }
  }
}

const DRAW = { old: drawOld, boxes: drawBoxes, new: drawNew };

/**
 * Something that can draw any of the sites, at any size. Small ones come from ready-made pictures,
 * so that hundreds of them cost next to nothing. `images` are bitmaps, by name.
 *
 * `all` makes every one of those pictures before it's needed. It calls `pause` after each few, and
 * stops if that comes back with nothing.
 */
export function painter({ images, face, density }) {
  const ready = new Map();

  const paint = (ctx, site, skin, fine) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, SITE.width, SITE.height);
    ctx.clip();
    DRAW[skin](ctx, { ...site, image: images[site.photo], face }, fine);
    ctx.restore();
  };

  /** One site as a picture, at one of three sizes, each half of the one before. */
  const picture = (site, skin, size) => {
    const key = `${skin}${skin === "boxes" ? site.look : site.key}/${size}`;
    if (ready.has(key)) return ready.get(key);
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil(size * density);
    canvas.height = Math.ceil((size * SITE.height * density) / SITE.width);
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    if (size === 96) {
      ctx.scale(canvas.width / SITE.width, canvas.height / SITE.height);
      paint(ctx, site, skin, false);
    } else {
      ctx.drawImage(picture(site, skin, size * 2), 0, 0, canvas.width, canvas.height);
    }
    ready.set(key, canvas);
    return canvas;
  };

  const draw = (ctx, site, skin, x, y, width) => {
    const height = (width * SITE.height) / SITE.width;
    if (width <= 96) {
      const size = width > 48 ? 96 : width > 24 ? 48 : 24;
      ctx.drawImage(picture(site, skin, size), x, y, width, height);
      return;
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(width / SITE.width, width / SITE.width);
    paint(ctx, site, skin, width > 200);
    ctx.restore();
  };

  const all = async pause => {
    for (let nth = 0; nth < SITES.length; nth++) {
      for (const skin of ["old", "new", "boxes"]) picture(siteOf(nth), skin, 24);
      if (nth % 2 && !(await pause())) return false;
    }
    return true;
  };

  return { draw, all };
}
