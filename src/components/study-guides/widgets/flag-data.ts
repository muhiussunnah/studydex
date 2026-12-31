/**
 * The 26 letter flags and 10 numeral pennants of the International Code of
 * Signals as plain shapes. The pole is on the left. Checked one by one against
 * the printed plate "International Flags and Pennants" and the heraldic
 * descriptions in Wikipedia, "International maritime signal flags".
 */

export type FlagColor = "white" | "black" | "red" | "blue" | "yellow";

export const FLAG_COLORS: Record<FlagColor, string> = {
  white: "#ffffff",
  black: "#141414",
  red: "#d0202e",
  blue: "#143f9e",
  yellow: "#ffd200",
};

type Point = [number, number];
export type FlagShape = { color: FlagColor; points: Point[] } | { color: FlagColor; circle: [number, number, number] };

/** Outline of the cloth; shapes are cut off at its edge. */
export type FlagOutline = "square" | "swallow" | "pennant";

export type SignalFlag = {
  char: string;
  /** Spelling alphabet of the Code: Alfa and Juliett are written this way on purpose. */
  name: string;
  outline: FlagOutline;
  /** The pattern in words, read out to screen readers. */
  pattern: string;
  shapes: FlagShape[];
};

/** Letter flags are 60 by 50, pennants 110 by 34 narrowing to 14. */
export const FLAG_SIZE: Record<FlagOutline, Point> = { square: [60, 50], swallow: [60, 50], pennant: [110, 34] };
export const FLAG_EDGE: Record<FlagOutline, Point[]> = {
  square: [[0, 0], [60, 0], [60, 50], [0, 50]],
  swallow: [[0, 0], [60, 0], [44, 25], [60, 50], [0, 50]],
  pennant: [[0, 0], [110, 10], [110, 24], [0, 34]],
};

/* ── Pattern pieces, each for a cloth of w by h ──────────────────────────── */

const box = (color: FlagColor, x: number, y: number, w: number, h: number): FlagShape => ({
  color,
  points: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]],
});
type Draw = (w: number, h: number) => FlagShape[];

const plain = (color: FlagColor): Draw => (w, h) => [box(color, 0, 0, w, h)];

/** Stripes in equal parts, or in the given shares. */
const upright = (colors: FlagColor[], shares = colors.map(() => 1)): Draw => (w, h) => {
  const all = shares.reduce((a, b) => a + b, 0);
  let x = 0;
  return colors.map((c, i) => {
    const wide = (w * shares[i]!) / all;
    x += wide;
    return box(c, x - wide, 0, wide, h);
  });
};
const level = (colors: FlagColor[], shares = colors.map(() => 1)): Draw => (w, h) => {
  const all = shares.reduce((a, b) => a + b, 0);
  let y = 0;
  return colors.map((c, i) => {
    const high = (h * shares[i]!) / all;
    y += high;
    return box(c, 0, y - high, w, high);
  });
};
/** Top left, top right, bottom left, bottom right. */
const quarters = (a: FlagColor, b: FlagColor, c: FlagColor, d: FlagColor): Draw => (w, h) => [
  box(a, 0, 0, w / 2, h / 2),
  box(b, w / 2, 0, w / 2, h / 2),
  box(c, 0, h / 2, w / 2, h / 2),
  box(d, w / 2, h / 2, w / 2, h / 2),
];
/** `at` is the middle of the upright bar, as a share of the width. */
const cross = (ground: FlagColor, bar: FlagColor, thick: number, at = 0.5): Draw => (w, h) => [
  box(ground, 0, 0, w, h),
  box(bar, w * at - thick / 2, 0, thick, h),
  box(bar, 0, h / 2 - thick / 2, w, thick),
];
/** Corner to corner; d is half the width of a bar, measured along the edge. */
const saltire = (ground: FlagColor, bar: FlagColor, d = 6): Draw => (w, h) => [
  box(ground, 0, 0, w, h),
  { color: bar, points: [[-d, 0], [d, 0], [w + d, h], [w - d, h]] },
  { color: bar, points: [[w - d, 0], [w + d, 0], [d, h], [-d, h]] },
];
const disc = (ground: FlagColor, dot: FlagColor, r: number, at = 0.5): Draw => (w, h) => [box(ground, 0, 0, w, h), { color: dot, circle: [w * at, h / 2, r] }];
/** Boxes inside each other, outside first; each is the given share of the flag. */
const nested = (colors: FlagColor[], shares: number[]): Draw => (w, h) =>
  colors.map((c, i) => box(c, (w * (1 - shares[i]!)) / 2, (h * (1 - shares[i]!)) / 2, w * shares[i]!, h * shares[i]!));
const checks = (a: FlagColor, b: FlagColor, n: number): Draw => (w, h) =>
  Array.from({ length: n * n }, (_, i) => {
    const [row, col] = [Math.floor(i / n), i % n];
    return box((row + col) % 2 ? b : a, (w * col) / n, (h * row) / n, w / n, h / n);
  });
/** Slanted stripes that rise to the right, counted from the top left corner. */
const slanted = (a: FlagColor, b: FlagColor, n: number): Draw => (w, h) =>
  Array.from({ length: n }, (_, i) => {
    const [p, q] = [(2 * i) / n, (2 * (i + 1)) / n];
    return { color: i % 2 ? b : a, points: [[w * p, 0], [w * q, 0], [0, h * q], [0, h * p]] };
  });

const CODE: [char: string, name: string, outline: FlagOutline, pattern: string, draw: Draw][] = [
  ["A", "Alfa", "swallow", "swallow-tailed, white half at the pole, blue half with the notch", upright(["white", "blue"])],
  ["B", "Bravo", "swallow", "swallow-tailed, all red", plain("red")],
  ["C", "Charlie", "square", "five level stripes: blue, white, red, white, blue", level(["blue", "white", "red", "white", "blue"])],
  ["D", "Delta", "square", "three level stripes: yellow, a wide blue one, yellow", level(["yellow", "blue", "yellow"], [1, 2, 1])],
  ["E", "Echo", "square", "blue top half, red bottom half", level(["blue", "red"])],
  ["F", "Foxtrot", "square", "red diamond on white, its points touch the edges", (w, h) => [box("white", 0, 0, w, h), { color: "red", points: [[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]] }]],
  ["G", "Golf", "square", "six upright stripes: yellow, blue, yellow, blue, yellow, blue", upright(["yellow", "blue", "yellow", "blue", "yellow", "blue"])],
  ["H", "Hotel", "square", "white half at the pole, red half", upright(["white", "red"])],
  ["I", "India", "square", "black disc on yellow", disc("yellow", "black", 12)],
  ["J", "Juliett", "square", "three level stripes: blue, white, blue", level(["blue", "white", "blue"])],
  ["K", "Kilo", "square", "yellow half at the pole, blue half", upright(["yellow", "blue"])],
  ["L", "Lima", "square", "four quarters: yellow and black on top, black and yellow below", quarters("yellow", "black", "black", "yellow")],
  ["M", "Mike", "square", "white diagonal cross on blue", saltire("blue", "white")],
  ["N", "November", "square", "sixteen blue and white checks, blue in the top corner at the pole", checks("blue", "white", 4)],
  ["O", "Oscar", "square", "split from the top at the pole to the bottom corner: red above, yellow below", (w, h) => [box("yellow", 0, 0, w, h), { color: "red", points: [[0, 0], [w, 0], [w, h]] }]],
  ["P", "Papa", "square", "white box in the middle of blue", nested(["blue", "white"], [1, 0.45])],
  ["Q", "Quebec", "square", "all yellow", plain("yellow")],
  ["R", "Romeo", "square", "yellow upright cross on red", cross("red", "yellow", 11)],
  ["S", "Sierra", "square", "blue box in the middle of white", nested(["white", "blue"], [1, 0.45])],
  ["T", "Tango", "square", "three upright stripes: red at the pole, white, blue", upright(["red", "white", "blue"])],
  ["U", "Uniform", "square", "four quarters: red and white on top, white and red below", quarters("red", "white", "white", "red")],
  ["V", "Victor", "square", "red diagonal cross on white", saltire("white", "red")],
  ["W", "Whiskey", "square", "blue border, white border inside it, red box in the middle", nested(["blue", "white", "red"], [1, 0.64, 0.3])],
  ["X", "X-ray", "square", "blue upright cross on white", cross("white", "blue", 11)],
  ["Y", "Yankee", "square", "ten slanted stripes in yellow and red, rising away from the pole", slanted("yellow", "red", 10)],
  [
    "Z",
    "Zulu",
    "square",
    "four triangles that meet in the middle: yellow on top, blue on the right, red below, black at the pole",
    (w, h) => [
      { color: "yellow", points: [[0, 0], [w, 0], [w / 2, h / 2]] },
      { color: "blue", points: [[w, 0], [w, h], [w / 2, h / 2]] },
      { color: "red", points: [[0, h], [w, h], [w / 2, h / 2]] },
      { color: "black", points: [[0, 0], [w / 2, h / 2], [0, h]] },
    ],
  ],
  ["1", "One", "pennant", "white, red disc near the pole", disc("white", "red", 10, 0.23)],
  ["2", "Two", "pennant", "blue, white disc near the pole", disc("blue", "white", 10, 0.23)],
  ["3", "Three", "pennant", "three upright stripes: red at the pole, white, blue", upright(["red", "white", "blue"])],
  ["4", "Four", "pennant", "red with a white upright cross, the bar near the pole", cross("red", "white", 5, 0.35)],
  ["5", "Five", "pennant", "yellow half at the pole, blue half", upright(["yellow", "blue"])],
  ["6", "Six", "pennant", "black top half, white bottom half", level(["black", "white"])],
  ["7", "Seven", "pennant", "yellow top half, red bottom half", level(["yellow", "red"])],
  ["8", "Eight", "pennant", "white with a red upright cross, the bar near the pole", cross("white", "red", 5, 0.35)],
  ["9", "Nine", "pennant", "four quarters: white and black on top, red and yellow below", quarters("white", "black", "red", "yellow")],
  ["0", "Zero", "pennant", "three upright stripes: yellow, red, yellow", upright(["yellow", "red", "yellow"])],
];

export const FLAGS: SignalFlag[] = CODE.map(([char, name, outline, pattern, draw]) => ({ char, name, outline, pattern, shapes: draw(...FLAG_SIZE[outline]) }));
const BY_CHAR = new Map(FLAGS.map((f) => [f.char, f]));
export const flagOf = (char: string) => BY_CHAR.get(char);

/** "Flag A, Alfa: swallow-tailed, ..." */
export const flagLabel = (f: SignalFlag) => `${f.outline === "pennant" ? "Pennant" : "Flag"} ${f.char}, ${f.name}: ${f.pattern}`;

/* ── Words and checks ────────────────────────────────────────────────────── */

export type SignalFlagsProps = {
  title?: string;
  prompt?: string;
  /** Single-letter meaning by capital letter: {"A": "...", "B": "..."}. */
  meanings?: Record<string, string>;
  /** Word shown at the start. */
  example?: string;
  footnote?: string;
  url?: string;
  urlLabel?: string;
};

export const MAX_SIGNAL = 24;

/** Splits text into words of flags. Accents are dropped (É is E); what has no flag is listed in `skipped`. */
export function spellFlags(text: string): { words: SignalFlag[][]; skipped: string[]; repeats: boolean } {
  const clean = text.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
  const skipped = new Set<string>();
  const words = clean
    .split(/\s+/)
    .map((word) =>
      Array.from(word).flatMap((c) => {
        const f = flagOf(c);
        if (!f) skipped.add(c);
        return f ?? [];
      }),
    )
    .filter((w) => w.length);
  return { words, skipped: [...skipped], repeats: words.some((w) => new Set(w).size < w.length) };
}

export function flagProblems(props: SignalFlagsProps): string[] {
  const out: string[] = [];
  const meanings = Object.entries(props.meanings ?? {});
  for (const [k, text] of meanings) {
    if (!/^[A-Z]$/.test(k)) out.push(`meanings has "${k}", which is not a letter from A to Z${/^[a-z]$/.test(k) ? " (write it as a capital)" : ""}`);
    else if (!String(text ?? "").trim()) out.push(`meanings has no text for "${k}"`);
  }
  if (meanings.length && !/^https:\/\//.test(props.url ?? "")) out.push("has meanings, but no source link (url)");
  if (props.example !== undefined) {
    const { words, skipped } = spellFlags(props.example);
    if (!words.length || skipped.length) out.push(`example "${props.example}" can only have letters and digits`);
    if (props.example.length > MAX_SIGNAL) out.push(`example is longer than ${MAX_SIGNAL} characters`);
  }
  return out;
}
