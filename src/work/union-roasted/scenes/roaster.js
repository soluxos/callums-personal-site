import { scatter } from "./Flurry";

const STEP = 1 / 120;
const BEANS = 172;
const ROASTED = 3.2;
export const FRAMES = 24;

const { atan2, cos, hypot, max, min, PI, sin, sqrt } = Math;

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
    // In from the farm, to somewhere inside the drum.
    from: upright ? [-radius * 0.2, height * 0.13] : [-radius * 0.15, y + radius * 0.42],
    to: upright ? [x - radius * 0.15, y - radius * 0.2] : [x - radius * 0.6, y + radius * 0.46],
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
    for (let at = 0; at < 260; at++) this.step();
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
    const { drum, from, to, bag, gravity, door, long, upright } = this.place;
    for (const bean of this.beans) {
      const across = (bean.x - drum.x) / drum.radius;
      const down = (bean.y - drum.y) / drum.radius;
      bean.roast = min(ROASTED, max(0, ((upright ? down : across) + 0.75) * 2.3));
    }
    const lip = [drum.x + cos(door) * drum.radius, drum.y + sin(door) * drum.radius];
    for (const [start, end, roast, count, time] of [
      [from, to, 0, 20, 0.8],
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
    this.owed = min(this.owed + seconds, STEP * 7);
    while (this.owed >= STEP) {
      this.owed -= STEP;
      this.step();
    }
  }

  step() {
    const { beans, place, random } = this;
    const { drum, long, gravity, from, to, bag, door, way, upright } = place;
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
        const end = [to[0] + (random() - 0.5) * long * 3, to[1] + (random() - 0.5) * long * 3];
        const time = (upright ? 0.62 : 0.78) + random() * 0.08;
        const [vx, vy] = thrown(start, end, time, gravity);
        this.add("air", ...start, { vx, vy });
      }
    }

    const inside = [];
    for (const bean of beans) {
      if (bean.leaves < this.time && bean.state === "in") {
        bean.state = "ride";
        bean.turn = atan2(bean.y - drum.y, bean.x - drum.x);
        bean.out = hypot(bean.x - drum.x, bean.y - drum.y);
        bean.lane = drum.radius - long * (0.3 + random() * 0.75);
        bean.quick = this.speed * way;
      }
      if (bean.state === "ride") {
        const before = [bean.x, bean.y];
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
          bean.vx = (bean.x - before[0]) / STEP;
          bean.vy = (bean.y - before[1]) / STEP;
        }
      } else if (bean.state === "in") inside.push(bean);
      else {
        bean.vy += gravity * STEP;
        bean.x += bean.vx * STEP;
        bean.y += bean.vy * STEP;
        bean.angle += bean.spin * STEP;
        bean.frame += bean.roll * STEP;
        const far = hypot(bean.x - drum.x, bean.y - drum.y);
        if (bean.state === "air" && far < drum.radius - bean.reach * 2) bean.state = "in";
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

  /** The ones in the drum, which are the only ones that touch each other. */
  tumble(inside) {
    const { drum, long, gravity } = this.place;
    const [turn, rim] = [this.speed, drum.radius];
    const paddle = long * 0.34;
    const paddles = Array.from({ length: 8 }, (_, at) => {
      const angle = this.turned + (at * PI) / 4;
      return [
        drum.x + cos(angle) * (rim - paddle * 0.7),
        drum.y + sin(angle) * (rim - paddle * 0.7),
      ];
    });

    for (const bean of inside) {
      bean.vy += gravity * STEP;
      if (this.pointer) {
        const [awayX, awayY] = [bean.x - this.pointer.x, bean.y - this.pointer.y];
        const far = hypot(awayX, awayY) || 1;
        const push = max(0, 1 - far / (long * 2.6)) * gravity * 6 * STEP;
        bean.vx += (awayX / far) * push;
        bean.vy += (awayY / far) * push;
      }
      bean.wasX = bean.x;
      bean.wasY = bean.y;
      bean.x += bean.vx * STEP;
      bean.y += bean.vy * STEP;
    }

    const cell = long * 0.72;
    const grid = new Map();
    for (const bean of inside) {
      bean.column = Math.floor(bean.x / cell);
      bean.row = Math.floor(bean.y / cell);
      const key = bean.column * 4096 + bean.row;
      const there = grid.get(key);
      if (there) there.push(bean);
      else grid.set(key, [bean]);
    }

    for (let round = 0; round < 3; round++) {
      for (const bean of inside) {
        for (let column = bean.column - 1; column <= bean.column + 1; column++) {
          for (let row = bean.row - 1; row <= bean.row + 1; row++) {
            for (const other of grid.get(column * 4096 + row) ?? []) {
              if (other === bean) continue;
              const [apartX, apartY] = [bean.x - other.x, bean.y - other.y];
              const far = hypot(apartX, apartY) || 0.01;
              const over = bean.reach + other.reach - far;
              if (over <= 0) continue;
              const push = (over / far) * 0.36;
              bean.x += apartX * push;
              bean.y += apartY * push;
              other.x -= apartX * push;
              other.y -= apartY * push;
              // They drag on each other a little, so they move as a crowd.
              const dragX = (bean.vx - other.vx) * 0.012 * STEP;
              const dragY = (bean.vy - other.vy) * 0.012 * STEP;
              bean.x -= dragX;
              bean.y -= dragY;
              other.x += dragX;
              other.y += dragY;
            }
          }
        }
        for (const [x, y] of paddles) {
          const [apartX, apartY] = [bean.x - x, bean.y - y];
          const far = hypot(apartX, apartY) || 0.01;
          const over = bean.reach + paddle - far;
          if (over <= 0) continue;
          bean.x += (apartX / far) * over;
          bean.y += (apartY / far) * over;
        }
        const [outX, outY] = [bean.x - drum.x, bean.y - drum.y];
        const far = hypot(outX, outY);
        const over = far - (rim - bean.reach);
        if (over > 0) {
          bean.x -= (outX / far) * over;
          bean.y -= (outY / far) * over;
          bean.held = true;
        }
      }
    }

    const most = drum.radius * 5;
    for (const bean of inside) {
      bean.vx = (bean.x - bean.wasX) / STEP;
      bean.vy = (bean.y - bean.wasY) / STEP;
      const [outX, outY] = [bean.x - drum.x, bean.y - drum.y];
      // How the wall is moving here.
      const [withX, withY] = [-outY * turn, outX * turn];
      if (bean.held) {
        bean.vx += (withX - bean.vx) * 0.12;
        bean.vy += (withY - bean.vy) * 0.12;
        bean.held = false;
      }
      const fast = hypot(bean.vx, bean.vy);
      const keep = (fast > most ? most / fast : 1) * 0.9985;
      bean.vx *= keep;
      bean.vy *= keep;
      // Carried round with the drum it keeps still, and falling back over the rest it rolls.
      const slip = hypot(bean.vx - withX, bean.vy - withY);
      const rolls = max(0, slip - drum.radius * 0.12);
      bean.frame += (rolls * STEP * FRAMES) / (long * 2.6);
      bean.angle += turn * STEP + (bean.spin * rolls * STEP) / (drum.radius * 1.4);
    }
  }
}
