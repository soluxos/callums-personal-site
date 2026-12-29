/*
 * Ripples in dots, from the dithered backgrounds of an older version of this site. It works out how high
 * the water is at each dot, and an 8 × 8 Bayer matrix decides whether that's enough to draw it.
 */

const MOST_DROPS = 24;
// How long a drop can be seen for, in seconds.
const GONE = 9;

const VERTEX = `#version 300 es
in vec2 corner;
void main() {
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;      // in dots
uniform float uUnit;     // and how many of them there are to the pond's own unit of length
uniform float uShape;    // 0 circles, 1 diamonds, 2 squares
uniform vec4 uDrops[${MOST_DROPS}];  // where, how old, how hard
uniform float uTouched[${MOST_DROPS}];
uniform vec3 uInk;
uniform vec3 uTouch;

out vec4 colour;

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
#define bayer4(a) (bayer2(0.5 * (a)) * 0.25 + bayer2(a))
#define bayer8(a) (bayer4(0.5 * (a)) * 0.25 + bayer2(a))

float bump(float x) {
  return exp(-x * x);
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 p = (gl_FragCoord.xy - 0.5 * uSize) / uUnit;

  float high = 0.0;
  float stirred = 0.0;
  float touched = 0.0;
  for (int i = 0; i < ${MOST_DROPS}; i++) {
    vec4 drop = uDrops[i];
    if (drop.w <= 0.0) continue;
    vec2 away = abs(p - drop.xy);
    float circle = length(away);
    float r = uShape < 0.5 ? circle : uShape < 1.5 ? 0.78 * (away.x + away.y) : max(away.x, away.y);
    float front = 0.21 * drop.z;
    float wide = 0.045 + 0.008 * drop.z;
    // A crest, then a trough, and again but lower. The troughs matter: where ripples cross they cancel out
    // as often as they add up, so it never just fills in.
    float ring = bump((r - front) / wide)
      - 0.75 * bump((r - front + 1.75 * wide) / wide) * step(1.2 * wide, front)
      + 0.55 * bump((r - front + 3.5 * wide) / wide) * step(2.6 * wide, front)
      - 0.4 * bump((r - front + 5.2 * wide) / wide) * step(4.3 * wide, front)
      + 0.25 * bump((r - front + 7.0 * wide) / wide) * step(6.1 * wide, front);
    float left = exp(-0.34 * drop.z) * exp(-1.1 * circle) * smoothstep(0.0, 0.25, drop.z)
      * (1.0 - smoothstep(${(GONE - 2).toFixed(1)}, ${GONE.toFixed(1)}, drop.z));
    float height = ring * left * drop.w;
    high += height;
    stirred += abs(height);
    touched += abs(height) * uTouched[i];
  }

  // It's calm between the rings, and the dots thin out towards the edge, so there isn't one.
  float edge = 1.0 - smoothstep(0.42, 1.0, length(2.0 * p * uUnit / uSize));
  // However many rings meet, there's always some water left between the dots.
  float full = 0.8 * (1.0 - exp(-1.7 * max(high, 0.0) * edge)) - 0.06;
  float shown = step(0.5, full + bayer8(cell) - 0.5);
  // Where somebody's ripples run into the rain, the two colours are dithered together as well.
  float mine = step(0.5, touched / max(stirred, 0.001) + bayer8(cell.yx + 3.0) - 0.5);
  colour = vec4(mix(uInk, uTouch, mine) * shown, shown);
}`;

function build(gl) {
  const program = gl.createProgram();
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(program));
  return program;
}

export const SHAPES = ["Circles", "Diamonds", "Squares"];

/** Water, on `canvas`. A length of 1 in it is how tall it is, or how wide when that's less. */
export class Pond {
  drops = [];
  shape = 0;

  constructor(canvas, dot) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
    if (!gl) throw new Error("No WebGL");
    this.canvas = canvas;
    this.gl = gl;
    this.dot = dot;
    const program = build(gl);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "corner");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    this.at = Object.fromEntries(
      ["uSize", "uUnit", "uShape", "uDrops", "uTouched", "uInk", "uTouch"].map(name => [
        name,
        gl.getUniformLocation(program, name),
      ])
    );
    gl.uniform3f(this.at.uTouch, 0, 0.565, 1);
  }

  resize(width, height) {
    const sharp = window.devicePixelRatio || 1;
    this.width = width;
    this.height = height;
    this.unit = Math.min(width, height);
    // Each dot is worked out once and then drawn larger, which is a lot less work for a phone. They're a whole
    // number of the screen's pixels, so they stay square.
    const dot = Math.max(1, Math.round(this.dot * sharp)) / sharp;
    const [across, down] = [Math.ceil(width / dot), Math.ceil(height / dot)];
    this.canvas.width = across;
    this.canvas.height = down;
    this.canvas.style.width = `${across * dot}px`;
    this.canvas.style.height = `${down * dot}px`;
    this.gl.viewport(0, 0, across, down);
    this.gl.uniform2f(this.at.uSize, across, down);
    this.gl.uniform1f(this.at.uUnit, this.unit / dot);
  }

  /** What it's drawn in, as CSS says it: `rgb(23, 23, 26)`. */
  set ink(colour) {
    const parts = colour.match(/[\d.]+/g).slice(0, 3);
    this.gl.uniform3f(this.at.uInk, ...parts.map(part => part / 255));
  }

  /** `x` and `y` are in pixels from the top left, and `touched` is for one that somebody made. */
  drop(x, y, { hard = 1, age = 0, touched = false } = {}) {
    const place = [(x - this.width / 2) / this.unit, (this.height / 2 - y) / this.unit];
    this.drops = [...this.drops.slice(1 - MOST_DROPS), { place, age, hard, touched }];
  }

  /** Somewhere in it, but not right at the edge. */
  rain(hard = 1, age = 0) {
    const reach = 0.24;
    const turn = Math.random() * 2 * Math.PI;
    const far = Math.sqrt(Math.random()) * reach;
    this.drop(
      this.width / 2 + Math.cos(turn) * far * this.width,
      this.height / 2 + Math.sin(turn) * far * this.height,
      { hard, age }
    );
  }

  /** Whether any that somebody made can still be seen. */
  get busy() {
    return this.drops.some(({ touched }) => touched);
  }

  /** Moves it on by `dt` seconds, or only the ones that somebody made. */
  frame(dt, onlyTouched) {
    const { gl, at } = this;
    this.drops = this.drops
      .map(drop => (onlyTouched && !drop.touched ? drop : { ...drop, age: drop.age + dt }))
      .filter(drop => drop.age < GONE);
    const drops = new Float32Array(MOST_DROPS * 4);
    const touched = new Float32Array(MOST_DROPS);
    this.drops.forEach(({ place, age, hard, touched: by }, i) => {
      drops.set([...place, age, hard], i * 4);
      touched[i] = by ? 1 : 0;
    });
    gl.uniform4fv(at.uDrops, drops);
    gl.uniform1fv(at.uTouched, touched);
    gl.uniform1f(at.uShape, this.shape);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  end() {
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
