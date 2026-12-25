/**
 * Logic of the time converter: reads a time in either clock, writes it in the
 * other one and in words, and moves it between the military letter zones.
 */

export type TimeConverterProps = {
  title?: string;
  prompt?: string;
  placeholder?: string;
  /** Times the reader can tap to try. */
  examples?: string[];
  /** Show the zone conversion. */
  zones?: boolean;
  /** Zone letters to start with. Default R (US Eastern standard time) and Z. */
  from?: string;
  to?: string;
  /** Zone letters listed under the result, for example the US zones: ["Z","R","S","T","U"]. */
  list?: string[];
  url?: string;
  urlLabel?: string;
  footnote?: string;
};

export type Zone = { letter: string; name: string; offset: number; where: string };

/** J (Juliett) is missing on purpose: it stands for the local time of the observer. */
export const ZONES: Zone[] = [
  { letter: "Y", name: "Yankee", offset: -12, where: "Baker Island" },
  { letter: "X", name: "X-ray", offset: -11, where: "American Samoa" },
  { letter: "W", name: "Whiskey", offset: -10, where: "Hawaii" },
  { letter: "V", name: "Victor", offset: -9, where: "Alaska standard" },
  { letter: "U", name: "Uniform", offset: -8, where: "Pacific standard, Alaska daylight" },
  { letter: "T", name: "Tango", offset: -7, where: "Mountain standard, Pacific daylight" },
  { letter: "S", name: "Sierra", offset: -6, where: "Central standard, Mountain daylight" },
  { letter: "R", name: "Romeo", offset: -5, where: "Eastern standard, Central daylight" },
  { letter: "Q", name: "Quebec", offset: -4, where: "Eastern daylight, Puerto Rico" },
  { letter: "P", name: "Papa", offset: -3, where: "Argentina, eastern Brazil" },
  { letter: "O", name: "Oscar", offset: -2, where: "South Georgia" },
  { letter: "N", name: "November", offset: -1, where: "Cape Verde" },
  { letter: "Z", name: "Zulu", offset: 0, where: "UTC, UK in winter" },
  { letter: "A", name: "Alfa", offset: 1, where: "Germany and Italy in winter" },
  { letter: "B", name: "Bravo", offset: 2, where: "Germany and Italy in summer" },
  { letter: "C", name: "Charlie", offset: 3, where: "Iraq, Kuwait, Qatar" },
  { letter: "D", name: "Delta", offset: 4, where: "United Arab Emirates" },
  { letter: "E", name: "Echo", offset: 5, where: "Pakistan" },
  { letter: "F", name: "Foxtrot", offset: 6, where: "Bangladesh, Diego Garcia" },
  { letter: "G", name: "Golf", offset: 7, where: "Thailand, Vietnam" },
  { letter: "H", name: "Hotel", offset: 8, where: "Philippines, Singapore" },
  { letter: "I", name: "India", offset: 9, where: "Japan, South Korea" },
  { letter: "K", name: "Kilo", offset: 10, where: "Guam" },
  { letter: "L", name: "Lima", offset: 11, where: "Solomon Islands" },
  { letter: "M", name: "Mike", offset: 12, where: "Marshall Islands" },
];

export const zoneOf = (letter?: string) => ZONES.find((z) => z.letter === letter?.toUpperCase());

/** The zones behind a list of letters; unknown letters are left out. */
export const zonesOf = (letters: string[] = []) => letters.flatMap((x) => zoneOf(x) ?? []);

/** minutes runs from 0 (0000) to 1440 (2400). */
export type ReadTime = { ok: true; minutes: number; zone?: string; note?: string } | { ok: false; error: string };

const fail = (error: string): ReadTime => ({ ok: false, error });

/** Reads 1800, 18:00, 6 pm, 6:30pm, 0600, 1800Z, noon. Returns null for an empty box. */
export function readClock(text: string): ReadTime | null {
  let t = text.trim().toLowerCase().replace(/\s+/g, " ");
  if (!t) return null;
  t = t.replace(/ ?(?:hours|hour|hrs)$/, "").replace(/([ap])\. ?m\.?$/, "$1m");
  if (t === "noon") return { ok: true, minutes: 720 };
  if (t === "midnight") return { ok: true, minutes: 0 };

  // Four digits and one letter is the military way to add a zone: 1800Z.
  let zone: string | undefined;
  const lettered = /^(\d{4}) ?([a-z])$/.exec(t);
  if (lettered) {
    zone = lettered[2]!.toUpperCase();
    if (!zoneOf(zone)) return fail(zone === "J" ? "J (Juliett) means local time, so leave the letter out." : `${zone} is not a zone letter.`);
    t = lettered[1]!;
  }

  const twelve = /^(\d{1,2})(?:[:. ]?(\d{2}))? ?([ap])m?$/.exec(t);
  if (twelve) {
    const [h, m, half] = [Number(twelve[1]), Number(twelve[2] ?? 0), twelve[3]];
    if (m > 59) return fail("Minutes go from 00 to 59.");
    if (h > 12 && h < 24) return fail(`${h} is already on the 24-hour clock, so leave out ${half}m.`);
    if (h < 1 || h > 12) return fail("The 12-hour clock goes from 1 to 12.");
    return { ok: true, minutes: (h % 12) * 60 + m + (half === "p" ? 720 : 0) };
  }

  const day = /^(\d{1,2})[:.](\d{2})$/.exec(t) ?? /^(\d{1,2}?)(\d{2})$/.exec(t.length > 2 ? t : "") ?? /^(\d{1,2})()$/.exec(t);
  if (!day) return fail("Write a time such as 1800, 18:00 or 6 pm.");
  const [h, m] = [Number(day[1]), Number(day[2])];
  if (m > 59) return fail("Minutes go from 00 to 59.");
  if (h > 24 || (h === 24 && m > 0)) return fail("Hours go from 00 to 23. Only 2400 starts with 24.");
  const minutes = h * 60 + m;
  // 6:00 or 6 could be either half of the day; 0600 and 18:00 could not.
  const unclear = h > 0 && h <= 12 && !day[1]!.startsWith("0") && !/^\d{4}$/.test(t);
  const note = unclear ? `Read as ${twelveHour(minutes)}. Add am or pm if you meant the other one.` : undefined;
  return { ok: true, minutes, zone, note };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** "1800"; 1440 stays "2400". */
export const military = (minutes: number, colon = "") => `${pad(Math.floor(minutes / 60))}${colon}${pad(minutes % 60)}`;

export function twelveHour(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  return `${h % 12 || 12}:${pad(minutes % 60)} ${h < 12 ? "AM" : "PM"}`;
}

const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = ["", "", "twenty", "thirty", "forty", "fifty"];

function numberWords(n: number): string {
  if (n < 20) return ONES[n]!;
  return TENS[Math.floor(n / 10)]! + (n % 10 ? `-${ONES[n % 10]}` : "");
}
/** Both digits are spoken: 06 is "zero six". */
const pairWords = (n: number) => (n < 10 ? `zero ${ONES[n]}` : numberWords(n));

/** "eighteen hundred hours", "zero six thirty hours". */
export function spoken(minutes: number): string {
  const [h, m] = [Math.floor(minutes / 60), minutes % 60];
  if (m === 0) return `${h === 0 ? "zero" : pairWords(h)} hundred hours`;
  return `${pairWords(h)} ${pairWords(m)} hours`;
}

export type ClockReport = { military: string; colon: string; twelve: string; words: string; note?: string };

export function describeClock(minutes: number): ClockReport {
  const note =
    minutes === 1440
      ? "2400 is midnight at the end of the day. It is the same moment as 0000 of the next day."
      : minutes === 0
        ? "0000 is midnight at the start of the day. The end of the same day is written 2400."
        : minutes === 720
          ? "1200 is noon."
          : undefined;
  return { military: military(minutes), colon: military(minutes, ":"), twelve: twelveHour(minutes), words: spoken(minutes), note };
}

/** Moves a time between zones. `day` is -1, 0 or 1 compared with the starting day. */
export function convertZone(minutes: number, from: Zone, to: Zone): { minutes: number; day: number } {
  const total = minutes + (to.offset - from.offset) * 60;
  const day = Math.floor(total / 1440);
  return { minutes: total - day * 1440, day };
}

export const dayText = (day: number) =>
  day === 0 ? "same day" : day === 1 ? "next day" : day === -1 ? "day before" : day > 1 ? `${day} days later` : `${-day} days earlier`;

export function timeProblems(props: TimeConverterProps): string[] {
  const out: string[] = [];
  for (const e of props.examples ?? []) {
    const r = readClock(String(e));
    if (!r?.ok) out.push(`example "${e}" cannot be read${r ? `: ${r.error}` : ""}`);
  }
  for (const x of props.list ?? []) if (!zoneOf(x)) out.push(`list: "${x}" is not a zone letter`);
  if (props.list && !props.zones) out.push("list is set, but zones is not true");
  for (const k of ["from", "to"] as const) {
    if (props[k] !== undefined && !zoneOf(props[k])) out.push(`${k}: "${props[k]}" is not a zone letter`);
    if (props[k] !== undefined && !props.zones) out.push(`${k} is set, but zones is not true`);
  }
  return out;
}

/** Text version of the result, for tools/gems/try_calculator.mjs. */
export function timeText(props: TimeConverterProps, input: { time?: string; from?: string; to?: string }): string {
  const r = readClock(String(input.time ?? ""));
  if (!r) return "Nothing to show yet.";
  if (!r.ok) return r.error;
  const d = describeClock(r.minutes);
  const lines = [`24-hour: ${d.military} (${d.colon})`, `12-hour: ${d.twelve}`, `In words: ${d.words}`];
  for (const n of [r.note, d.note]) if (n) lines.push(n);
  const [from, to] = [zoneOf(r.zone ?? input.from ?? props.from ?? "R"), zoneOf(input.to ?? props.to ?? "Z")];
  if (props.zones && from && to) {
    for (const zone of new Set([to, ...zonesOf(props.list)])) {
      const z = convertZone(r.minutes, from, zone);
      lines.push(`${d.military}${from.letter} is ${military(z.minutes)}${zone.letter}, ${twelveHour(z.minutes)}, ${dayText(z.day)}`);
    }
  }
  return lines.join("\n");
}
