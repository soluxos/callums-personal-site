import { scatter } from "./Flurry";

const STEP = 1 / 120;
const BEANS = 172;
const ROASTED = 3.2;
export const FRAMES = 24;

const { atan2, cos, floor, max, min, PI, sin, sqrt } = Math;

/**
 * Where everything stands, for a scene this size. The stylesheet lays the rest of it out from the same
 * numbers. Wide: left to right. Upright: one above another, and it all just falls.
 */
export function plan(width, height) {
  const upright = width < height;
  const radius = upright ? min(width * 0.28, height * 0.17) : min(width * 0.182, height * 0.345);
  const [x, y] = [width * (upright ? 0.62 : 0.5), height * (upright ? 0.445 : 0.582)];
  const bag = upright ? min(width * 0.43, height * 0.262) : min(width * 0.222, height * 0.422);
  const base = height * (upright ? 1.035 : 0.945);
  const mouth = { x: width * (upright ? 0.62 : 0.845), y: base - bag * 1.589 };
  return {
    upright,
    drum: { x, y, radius },
    bag: { ...mouth, width: bag, base },
    long: radius * (upright ? 0.2 : 0.176),
    gravity: radius * 2.7,
    // In from the farm, to near the middle of the drum: over its edge, and never through it.
    from: upright ? [-radius * 0.2, height * 0.13] : [-radius * 0.15, y + radius * 0.42],
    to: upright ? [x - radius * 0.1, y - radius * 0.1] : [x - radius * 0.3, y + radius * 0.16],
    flight: upright ? 0.62 : 1.05,
    // Out by the top and over, or straight down out of the bottom.
    door: upright ? PI * 0.42 : PI * 1.47,
    way: upright ? -1 : 1,
  };
}

/** What gets something from one place to another in `time`, under its own weight. */
const thrown = ([x, y], [toX, toY], time, gravity) => [
  (toX - x) / time,
  (toY - y) / time - (gravity * time) / 2,
];

const away = (bean, { x, y }) => sqrt((bean.x - x) ** 2 + (bean.y - y) ** 2);

/** For looking up what's near what: which bean was put in each cell last, and which was before it. */
const CELLS = 48;
const first = new Int16Array(CELLS * CELLS);
const before = new Int16Array(1024);

/**
 * Beans in a drum, with weight. They pour in green, get carried up the side and fall back over each
 * other, roast for as long as it's hot, and are let out into the bag.
 *
 * A bean is "in" the drum, or in the "air" on its way there, on a "ride" round the wall to the door,
 * or "out" of it, on its way to the bag.
 */
export class Roaster {
  constructor(place) {
    this.place = place;
    this.random = scatter(23);
    this.beans = [];
    this.turned = 0;
    this.speed = 0.3;
    this.heat = 0;
    this.time = 0;
    this.owed = 0;
    this.pouring = false;
    this.beat = "rest";
    this.pointer = null;

    const { drum, long } = place;
    for (let at = 0; at < BEANS; at++) {
      const angle = this.random() * PI * 2;
      const out = sqrt(this.random()) * (drum.radius - long);
      this.add("in", drum.x + cos(angle) * out, drum.y + sin(angle) * out);
    }
    this.settling = 260;
  }

  /** They start off floating, so this is for before anyone sees them. Says whether they're down. */
  settle(steps = this.settling) {
    for (; steps > 0 && this.settling > 0; steps--, this.settling--) this.step();
    return !this.settling;
  }

  add(state, x, y, more) {
    const { random, place } = this;
    const size = place.long * (0.9 + random() * 0.24);
    this.beans.push({
      state,
      x,
      y,
      vx: 0,
      vy: 0,
      size,
      reach: size * 0.29,
      roast: 0,
      // Some take longer than others.
      pace: 0.82 + random() * 0.36,
      done: ROASTED + (random() - 0.5) * 0.5,
      frame: random() * FRAMES,
      roll: 7 + random() * 12,
      angle: random() * PI * 2,
      spin: (random() - 0.5) * 5,
      ...more,
    });
  }

  /** Each beat sets something off, and whatever it is carries on until it's finished. */
  start(beat) {
    this.beat = beat;
    if (beat === "pack") {
      const { drum, door, way } = this.place;
      const far = bean => {
        const angle = atan2(bean.y - drum.y, bean.x - drum.x);
        return ((((door - angle) * way) % (PI * 2)) + PI * 2) % (PI * 2);
      };
      const ready = this.beans.filter(({ state }) => state === "in" || state === "air");
      // Whatever's nearest the door goes first.
      ready.forEach(bean => (bean.far = far(bean)));
      ready.sort((a, b) => a.far - b.far);
      ready.forEach((bean, at) => (bean.leaves = this.time + (at / ready.length) * 1.55));
    }
    if (beat === "label") this.pouring = true;
  }

  /** Everything at once, for when nothing moves: some on their way in, and some on their way out. */
  compose() {
    this.settle();
    const { drum, from, to, flight, bag, gravity, door, long, upright } = this.place;
    for (const bean of this.beans) {
      const across = (bean.x - drum.x) / drum.radius;
      const down = (bean.y - drum.y) / drum.radius;
      bean.roast = min(ROASTED, max(0, ((upright ? down : across) + 0.75) * 2.3));
    }
    const lip = [drum.x + cos(door) * drum.radius, drum.y + sin(door) * drum.radius];
    for (const [start, end, roast, count, time] of [
      [from, to, 0, 20, flight],
      [lip, [bag.x, bag.y + long], ROASTED, upright ? 6 : 26, upright ? 0.3 : 0.7],
    ]) {
      const [vx, vy] = thrown(start, end, time, gravity);
      for (let at = 0; at < count; at++) {
        const when = ((at + this.random()) / count) * time;
        const shake = () => (this.random() - 0.5) * long * 1.3;
        const y = start[1] + vy * when + (gravity * when * when) / 2;
        this.add("air", start[0] + vx * when + shake(), y + shake(), { roast });
      }
    }
  }

  advance(seconds) {
    this.settle();
    // However slow the frames, it keeps up with the beats, or they would leave before they were done.
    this.owed = min(this.owed + seconds, STEP * 30);
    while (this.owed >= STEP) {
      this.owed -= STEP;
      this.step();
    }
  }

  step() {
    const { beans, place, random } = this;
    const { drum, long, gravity, from, to, flight, bag, door, way, upright } = place;
    this.time += STEP;

    const hot = this.beat === "roast";
    const wanted = { roast: 1.25, pack: 1.5, label: 0.8, farm: 0.8, rest: 0.32 }[this.beat];
    this.speed += (wanted - this.speed) * STEP * 3;
    this.heat += ((hot ? 1 : this.beat === "pack" ? 0.55 : 0.2) - this.heat) * STEP * 2.6;
    this.turned += this.speed * STEP;

    if (this.pouring) {
      const inside = beans.filter(({ state }) => state === "in" || state === "air").length;
      const fresh = beans.filter(({ leaves }) => !leaves).length;
      if (fresh >= BEANS || inside > BEANS * 1.6) this.pouring = false;
      else if (random() < STEP * 100) {
        const start = [from[0], from[1] + (random() - 0.5) * long * 2.4];
        const end = [to[0] + (random() - 0.5) * long * 2, to[1] + (random() - 0.5) * long * 2];
        const time = flight + random() * 0.08;
        const [vx, vy] = thrown(start, end, time, gravity);
        this.add("air", ...start, { vx, vy });
      }
    }

    const inside = [];
    for (const bean of beans) {
      if (bean.leaves < this.time && bean.state === "in") {
        bean.state = "ride";
        bean.turn = atan2(bean.y - drum.y, bean.x - drum.x);
        bean.out = away(bean, drum);
        bean.lane = drum.radius - long * (0.3 + random() * 0.75);
        bean.quick = this.speed * way;
      }
      if (bean.state === "ride") {
        const [wasX, wasY] = [bean.x, bean.y];
        bean.quick += (way * 3.1 - bean.quick) * STEP * 4.2;
        const moved = bean.quick * STEP;
        bean.turn += moved;
        bean.far -= moved * way;
        bean.angle += moved;
        bean.out += (bean.lane - bean.out) * STEP * 5;
        bean.x = drum.x + cos(bean.turn) * bean.out;
        bean.y = drum.y + sin(bean.turn) * bean.out;
        bean.frame += bean.roll * STEP;
        if (bean.far < 0) {
          const time = (upright ? 0.26 : 0.66) + random() * 0.1;
          const end = [bag.x + (random() - 0.5) * bag.width * 0.5, bag.y + long * 0.5];
          bean.state = "out";
          [bean.vx, bean.vy] = thrown([bean.x, bean.y], end, time, gravity);
        } else {
          bean.vx = (bean.x - wasX) / STEP;
          bean.vy = (bean.y - wasY) / STEP;
        }
      } else if (bean.state === "in") inside.push(bean);
      else {
        bean.vy += gravity * STEP;
        bean.x += bean.vx * STEP;
        bean.y += bean.vy * STEP;
        bean.angle += bean.spin * STEP;
        bean.frame += bean.roll * STEP;
        // Over the edge is in: from there the wall holds it, however fast it came.
        if (bean.state === "air" && away(bean, drum) < drum.radius) bean.state = "in";
      }
      if (hot && bean.state === "in") {
        // It's hottest at the bottom.
        const near = 0.75 + (0.5 * (bean.y - drum.y)) / drum.radius;
        bean.roast = min(bean.done, bean.roast + STEP * this.heat * near * bean.pace * 1.4);
      }
    }
    this.beans = beans.filter(
      ({ state, x, y }) =>
        !(state === "out" && y > bag.y + long * 1.3) && !(state === "air" && x > bag.x + 1e3)
    );

    this.tumble(inside);
  }

  /**
   * The ones in the drum, which are the only ones that touch each other. This runs several times
   * a frame, so it's written out long: no lists or objects made along the way.
   */
  tumble(inside) {
    const { drum, long, gravity } = this.place;
    const [turn, rim] = [this.speed, drum.radius];
    const paddle = long * 0.34;
    const paddles = Array.from({ length: 8 }, (_, at) => {
      const angle = this.turned + (at * PI) / 4;
      return {
        x: drum.x + cos(angle) * (rim - paddle * 0.7),
        y: drum.y + sin(angle) * (rim - paddle * 0.7),
      };
    });

    for (const bean of inside) {
      bean.vy += gravity * STEP;
      if (this.pointer) {
        const awayX = bean.x - this.pointer.x;
        const awayY = bean.y - this.pointer.y;
        const far = sqrt(awayX * awayX + awayY * awayY) || 1;
        const push = max(0, 1 - far / (long * 2.6)) * gravity * 6 * STEP;
        bean.vx += (awayX / far) * push;
        bean.vy += (awayY / far) * push;
      }
      bean.wasX = bean.x;
      bean.wasY = bean.y;
      bean.x += bean.vx * STEP;
      bean.y += bean.vy * STEP;
    }

    const cell = max(long * 0.72, (rim * 2.4) / (CELLS - 2));
    const left = drum.x - rim * 1.2;
    const top = drum.y - rim * 1.2;
    const within = place => min(CELLS - 2, max(1, floor(place / cell) + 1));
    const count = min(inside.length, before.length);
    first.fill(-1);
    for (let at = 0; at < count; at++) {
      const bean = inside[at];
      bean.cell = within(bean.y - top) * CELLS + within(bean.x - left);
      before[at] = first[bean.cell];
      first[bean.cell] = at;
    }

    for (let round = 0; round < 3; round++) {
      for (let at = 0; at < count; at++) {
        const bean = inside[at];
        for (let row = -CELLS; row <= CELLS; row += CELLS) {
          for (let place = bean.cell + row - 1; place <= bean.cell + row + 1; place++) {
            for (let next = first[place]; next >= 0; next = before[next]) {
              if (next === at) continue;
              const other = inside[next];
              const apartX = bean.x - other.x;
              const apartY = bean.y - other.y;
              const room = bean.reach + other.reach;
              const square = apartX * apartX + apartY * apartY;
              if (square >= room * room) continue;
              const far = sqrt(square) || 0.01;
              const push = ((room - far) / far) * 0.36;
              // They drag on each other a little, so they move as a crowd.
              const moveX = apartX * push - (bean.vx - other.vx) * 0.012 * STEP;
              const moveY = apartY * push - (bean.vy - other.vy) * 0.012 * STEP;
              bean.x += moveX;
              bean.y += moveY;
              other.x -= moveX;
              other.y -= moveY;
            }
          }
        }
        const outX = bean.x - drum.x;
        const outY = bean.y - drum.y;
        const out = sqrt(outX * outX + outY * outY);
        // The paddles are all at the wall.
        if (out > rim - paddle * 3 - bean.reach) {
          for (let nth = 0; nth < 8; nth++) {
            const apartX = bean.x - paddles[nth].x;
            const apartY = bean.y - paddles[nth].y;
            const room = bean.reach + paddle;
            const square = apartX * apartX + apartY * apartY;
            if (square >= room * room) continue;
            const far = sqrt(square) || 0.01;
            bean.x += (apartX / far) * (room - far);
            bean.y += (apartY / far) * (room - far);
          }
          const wideX = bean.x - drum.x;
          const wideY = bean.y - drum.y;
          const wide = sqrt(wideX * wideX + wideY * wideY);
          const over = wide - (rim - bean.reach);
          if (over > 0) {
            bean.x -= (wideX / wide) * over;
            bean.y -= (wideY / wide) * over;
            bean.held = true;
          }
        }
      }
    }

    const most = drum.radius * 5;
    for (const bean of inside) {
      bean.vx = (bean.x - bean.wasX) / STEP;
      bean.vy = (bean.y - bean.wasY) / STEP;
      // How the wall is moving here.
      const withX = -(bean.y - drum.y) * turn;
      const withY = (bean.x - drum.x) * turn;
      if (bean.held) {
        bean.vx += (withX - bean.vx) * 0.12;
        bean.vy += (withY - bean.vy) * 0.12;
        bean.held = false;
      }
      const fast = sqrt(bean.vx * bean.vx + bean.vy * bean.vy);
      const keep = (fast > most ? most / fast : 1) * 0.9985;
      bean.vx *= keep;
      bean.vy *= keep;
      // Carried round with the drum it keeps still, and falling back over the rest it rolls.
      const slip = sqrt((bean.vx - withX) ** 2 + (bean.vy - withY) ** 2);
      const rolls = max(0, slip - drum.radius * 0.12);
      bean.frame += (rolls * STEP * FRAMES) / (long * 2.6);
      bean.angle += turn * STEP + (bean.spin * rolls * STEP) / (drum.radius * 1.4);
    }
  }
}
