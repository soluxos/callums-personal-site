/*
 * The game on the About page. Everything is in units: the court is 100 by 100, however large it's drawn.
 */
const CREATURE = [
  "..#......#..",
  "...#....#...",
  "..########..",
  ".##.####.##.",
  "############",
  "#.########.#",
  "..##....##..",
  ".##......##.",
];
const COLUMNS = CREATURE[0].length;
const BLOCK = 5.6;
const LEFT = (100 - COLUMNS * BLOCK) / 2;
const TOP = 9;

const BAT = { width: 24, height: 3.4, y: 93 };
const BALL = 2.3;
const SPEED = 74;
// The furthest from straight up it can be sent, in radians, from the very end of the bat.
const LEAN = 0.95;

// Playing itself, how many blocks it knocks out before it stops and they come back.
const HITS = 7;
// Seconds between blocks coming back, and how long each takes.
const APART = 0.05;
const GROW = 0.34;

const clamp = (value, least, most) => Math.min(most, Math.max(least, value));
const spring = t => 1 - Math.cos(t * Math.PI * 1.5) * Math.exp(-4.6 * t);

/** Starts it on `canvas`. It only moves in the modes that should, and says when a round is over. */
export function startGame(canvas, { onLap }) {
  const court = canvas.parentElement;
  const context = canvas.getContext("2d");
  const blocks = CREATURE.flatMap((row, y) =>
    [...row].flatMap((cell, x) => (cell === "#" ? [{ x, y, gone: false, size: 1, wait: 0 }] : []))
  );
  const home = () => ({ x: bat.x, y: BAT.y - BALL, vx: 0, vy: 0 });

  const bat = { x: 50, to: 50 };
  let ball = home();
  let mode = "rest";
  let colours = {};
  let frame = 0;
  let before = 0;
  let hits = 0;
  // Waiting on the bat, in play, or putting the blocks back.
  let phase = "ready";
  let clock = 0;
  let hand = false;
  let keys = 0;
  // Where on the bat to catch it, from -1 to 1, which is what decides where it goes next.
  let aim = 0;

  function measure() {
    const { width, height } = canvas.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    const style = getComputedStyle(canvas);
    colours = {
      ink: style.getPropertyValue("--color-ink"),
      ball: style.getPropertyValue("--color-focus"),
    };
    draw();
  }

  function draw() {
    const unit = canvas.width / 100;
    context.setTransform(unit, 0, 0, unit, 0, 0);
    context.clearRect(0, 0, 100, 100);
    context.fillStyle = colours.ink;
    // A hair of space between them, which has to be a whole pixel or they come out different sizes.
    const gap = Math.max(1, Math.round(unit * 0.55)) / unit;
    const snap = value => Math.round(value * unit) / unit;
    for (const { x, y, size } of blocks) {
      if (size <= 0) continue;
      const side = (BLOCK - gap) * size;
      const inset = (BLOCK - side) / 2;
      const [left, top] = [LEFT + x * BLOCK + inset, TOP + y * BLOCK + inset];
      if (size === 1) context.fillRect(snap(left), snap(top), snap(side), snap(side));
      else context.fillRect(left, top, side, side);
    }
    context.beginPath();
    context.roundRect(bat.x - BAT.width / 2, BAT.y, BAT.width, BAT.height, 1);
    context.fill();
    context.fillStyle = colours.ball;
    context.beginPath();
    context.arc(ball.x, ball.y, BALL, 0, Math.PI * 2);
    context.fill();
  }

  function send(lean) {
    ball.vx = SPEED * Math.sin(lean * LEAN);
    ball.vy = -SPEED * Math.cos(lean * LEAN);
  }

  /** Picks a block for it to go for from the bat at `x`, if that's anywhere it can reach. */
  function choose(x) {
    const left = blocks.filter(({ gone }) => !gone);
    const { x: column, y: row } = left[Math.floor(Math.random() * left.length)] ?? { x: 6, y: 0 };
    const across = LEFT + (column + 0.5) * BLOCK - x;
    const up = BAT.y - TOP - (row + 0.5) * BLOCK;
    aim = clamp(Math.atan2(across, up) / LEAN, -0.8, 0.8);
  }

  function serve() {
    phase = "play";
    choose(bat.x);
    send(aim);
  }

  /** They all come back, a row at a time from the top. */
  function restore() {
    phase = "restore";
    clock = 0;
    hits = 0;
    let turn = 0;
    for (const block of blocks) if (block.gone) block.wait = turn++ * APART;
  }

  function bounce() {
    for (const block of blocks) {
      if (block.gone) continue;
      const middle = { x: LEFT + (block.x + 0.5) * BLOCK, y: TOP + (block.y + 0.5) * BLOCK };
      const away = { x: ball.x - middle.x, y: ball.y - middle.y };
      const reach = BLOCK / 2 + BALL;
      if (Math.abs(away.x) > reach || Math.abs(away.y) > reach) continue;
      block.gone = true;
      hits += 1;
      choose(ball.x);
      if (Math.abs(away.x) > Math.abs(away.y)) ball.vx = Math.sign(away.x) * Math.abs(ball.vx);
      else ball.vy = Math.sign(away.y) * Math.abs(ball.vy);
      return;
    }
  }

  function moveBat(time) {
    if (keys) {
      hand = true;
      bat.to = clamp(bat.to + keys * 105 * time, BAT.width / 2, 100 - BAT.width / 2);
    } else if (!hand) {
      // It only goes after the ball once that's on its way down, as a person would.
      if (phase !== "play") bat.to = 50;
      else if (ball.vy > 0) bat.to = ball.x - aim * (BAT.width / 2);
    }
    bat.to = clamp(bat.to, BAT.width / 2, 100 - BAT.width / 2);
    bat.x += (bat.to - bat.x) * (1 - Math.exp(-(hand ? 24 : 10) * time));
  }

  function moveBall(time) {
    ball.x += ball.vx * time;
    ball.y += ball.vy * time;
    if (ball.x < BALL || ball.x > 100 - BALL) {
      ball.vx = Math.abs(ball.vx) * (ball.x < BALL ? 1 : -1);
      ball.x = clamp(ball.x, BALL, 100 - BALL);
    }
    if (ball.y < BALL) ball.vy = Math.abs(ball.vy);
    bounce();

    const onBat = Math.abs(ball.x - bat.x) < BAT.width / 2 + BALL;
    if (ball.vy > 0 && onBat && ball.y > BAT.y - BALL && ball.y < BAT.y + BAT.height) {
      const cleared = blocks.every(({ gone }) => gone);
      if (cleared || (!hand && hits >= HITS) || mode === "rest") {
        ball = home();
        return restore();
      }
      send(clamp((ball.x - bat.x) / (BAT.width / 2), -1, 1));
    }
    // Missed: nothing's lost but the ball, and there's always another.
    if (ball.y > 106) {
      ball = home();
      phase = "ready";
      clock = 0;
    }
  }

  function tick(now) {
    const time = Math.min(0.032, (now - before) / 1000 || 0);
    before = now;
    clock += time;
    moveBat(time);

    let growing = false;
    for (const block of blocks) {
      if (block.gone && phase === "restore") {
        const age = (clock - block.wait) / GROW;
        growing = true;
        if (age < 0) continue;
        block.size = age >= 1 ? 1 : spring(age);
        if (age >= 1) block.gone = false;
      } else if (block.gone) block.size = Math.max(0, block.size - time * 9);
    }

    if (phase === "play") moveBall(time);
    else ball = home();
    if (phase === "restore" && !growing) {
      phase = "ready";
      clock = 0;
      onLap();
    }
    if (phase === "ready" && mode === "play" && clock > 0.7) serve();

    draw();
    const still = phase === "ready" && mode !== "play" && Math.abs(bat.x - bat.to) < 0.05;
    frame = still ? 0 : requestAnimationFrame(tick);
  }

  function run() {
    if (frame || mode === "still" || mode === "paused") return;
    before = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  const follow = event => {
    const { left, width } = canvas.getBoundingClientRect();
    bat.to = ((event.clientX - left) / width) * 100;
    hand = true;
    run();
  };
  const leave = () => {
    hand = false;
  };
  const press = event => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!way) return;
    event.preventDefault();
    keys = way;
    run();
  };
  const release = event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") keys = 0;
  };

  court.addEventListener("pointerdown", follow);
  court.addEventListener("pointermove", follow);
  court.addEventListener("pointerleave", leave);
  court.addEventListener("pointercancel", leave);
  court.addEventListener("keydown", press);
  court.addEventListener("keyup", release);
  court.addEventListener("blur", leave);

  const sizes = new ResizeObserver(measure);
  sizes.observe(canvas);
  // The light switch changes what colour it should be.
  const theme = new MutationObserver(measure);
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  return {
    setMode(next) {
      mode = next;
      if (next === "paused" || next === "still") pause();
      else run();
    },
    stop() {
      pause();
      sizes.disconnect();
      theme.disconnect();
      court.removeEventListener("pointerdown", follow);
      court.removeEventListener("pointermove", follow);
      court.removeEventListener("pointerleave", leave);
      court.removeEventListener("pointercancel", leave);
      court.removeEventListener("keydown", press);
      court.removeEventListener("keyup", release);
      court.removeEventListener("blur", leave);
    },
  };
}
