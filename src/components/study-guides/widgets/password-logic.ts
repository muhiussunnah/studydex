/**
 * Logic of the password check. Pure functions on a string: nothing here talks
 * to a server, a store or the console, and nothing may be added that does.
 */

import { listText } from "./calc-values";

export const RULE_IDS = [
  "minLength",
  "maxLength",
  "maxRepeat",
  "noSequence",
  "notCommon",
  "noWords",
  "minUnique",
  "minKinds",
  "upper",
  "lower",
  "digit",
  "symbol",
] as const;
export type RuleId = (typeof RULE_IDS)[number];

/** Rules that make no sense without a number. The others have a default or need none. */
const NEEDS_VALUE: RuleId[] = ["minLength", "maxLength", "minUnique", "minKinds"];

export type PasswordRule = {
  id: RuleId;
  value?: number;
  label: string;
  why?: string;
  /** Where the rule comes from, as text or as an https link. */
  source?: string;
};

export type PasswordCheckProps = {
  title?: string;
  prompt?: string;
  rules: PasswordRule[];
  /** Words the noWords rule looks for, for example the name of the site. */
  words?: string[];
  footnote?: string;
  url?: string;
  urlLabel?: string;
};

/**
 * Very common passwords and the words people build them from. Digits and signs
 * at either end and swaps such as @ for a are taken off before the look-up, so
 * "password" also covers P@ssw0rd123!.
 */
export const COMMON = new Set(
  `123123 123321 123456 1234567 12345678 123456789 1234567890 0123456789 111111 11111111 000000 00000000 112233 121212
  131313 222222 333333 444444 555555 654321 666666 777777 7777777 888888 88888888 987654 987654321 999999 101010
  159753 147258 147258369 789456 789456123 741852963 123654 142536 102030 010203 246810 1q2w3e 1q2w3e4r 1q2w3e4r5t q1w2e3r4
  1qaz2wsx zaq12wsx qazwsx qwe123 abc123 a1b2c3 a1b2c3d4 aa123456 asd123 123abc 123qwe 1234qwer qwer1234 pass1234
  abcd abcdef abcdefg abcdefgh qwer qwert qwerty qwertyui qwertyuiop qwertz azerty asdf asdfgh asdfghjkl zxcvbn
  zxcvbnm password passwords passwort passw pass passcode passphrase mypassword newpassword oldpassword thepassword
  password1 changeme changeit change default temp temporary tempo secret topsecret mysecret private guest user username
  login logon signin welcome welcomeback letmein letmeinnow openup opensesame access admin administrator root toor sysadmin
  manager master superuser super server computer laptop internet network wifi system service support office company
  test tester testing test123 testtest sample example demo trial hello hellothere helloworld goodbye thanks please
  iloveyou ilove loveyou lovely love loveme mylove forever always princess prince queen king angel angels baby
  babygirl babyboy sweetheart sweety sunshine sunflower flower flowers rainbow butterfly summer winter spring autumn
  january february march april june july august september october november december monday tuesday wednesday thursday
  friday saturday sunday football baseball basketball soccer hockey tennis golf softball swimming running champion winner
  monkey dragon tiger lion eagle falcon horse dolphin panther jaguar shark wolf bear puppy kitten cookie chocolate cheese
  banana orange apple cherry pepper ginger strawberry pumpkin batman superman spiderman pokemon starwars ninja samurai
  pirate wizard phantom shadow ghost warrior hunter killer ranger maverick soldier marine army navy airforce military
  freedom liberty america american patriot merlin mustang corvette ferrari porsche mercedes yankees cowboys steelers
  michael jennifer jessica ashley daniel andrew thomas robert george charlie jordan michelle nicole matthew joshua william
  richard joseph anthony hannah amanda samantha maggie buster bailey blessed blessing trust trustno whatever nothing
  something anything everything matrix diamond silver golden purple yellow black white green blue orange1 qwerty1
  trustno1 myspace facebook google amazon android iphone samsung lifehack money dollar lucky success family friends friend mother father mommy daddy brother sister teacher student school college`.split(/\s+/),
);

/** Runs people type without thinking. Each one is also read backwards. */
const RUNS = ["abcdefghijklmnopqrstuvwxyz", "01234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm", "1qaz2wsx3edc4rfv5tgb6yhn7ujm"];

const SWAPS: Record<string, string> = { "@": "a", "4": "a", "8": "b", "3": "e", "6": "g", "1": "i", "!": "i", "0": "o", "5": "s", $: "s", "7": "t", "+": "t" };
const chars = (text: string) => Array.from(text);
const unswap = (text: string) => chars(text).map((c) => SWAPS[c] ?? c).join("");
/** Takes digits and signs off both ends. With more than 8 of them the word is no longer what matters. */
const core = (text: string) => {
  const word = text.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  return text.length - word.length > 8 ? text : word;
};

/** The common password this one is built from, or null. */
export function commonBase(text: string): string | null {
  const t = text.toLowerCase();
  // "l" and "i" share the swaps 1 and !, so both readings are tried.
  const tries = [t, core(t), unswap(t), unswap(core(t)), core(unswap(t)), unswap(t.replace(/[1!]/g, "l")), unswap(core(t).replace(/[1!]/g, "l"))];
  for (const x of tries) {
    if (COMMON.has(x)) return x;
    const twice = /^(.{3,}?)\1+$/u.exec(x)?.[1];
    if (twice && COMMON.has(twice)) return twice;
  }
  return null;
}

/** The longest run of neighbours such as abcd, 4321 or qwer, when it has at least `least` characters. */
export function sequenceIn(text: string, least = 4): string | null {
  const t = text.toLowerCase();
  let best = "";
  for (const run of RUNS.flatMap((r) => [r, chars(r).reverse().join("")])) {
    for (let i = 0; i < t.length; i++) {
      let n = best.length + 1;
      while (i + n <= t.length && run.includes(t.slice(i, i + n))) best = t.slice(i, i + n++);
    }
  }
  return best.length >= Math.max(2, least) ? best : null;
}

/** Longest stretch of one repeated character: "aaa" in "baaad". */
export function repeatIn(text: string): string {
  let best = "";
  let now = "";
  for (const c of chars(text)) {
    now = now.startsWith(c) ? now + c : c;
    if (chars(now).length > chars(best).length) best = now;
  }
  return best;
}

export type Kind = "lower" | "upper" | "digit" | "symbol" | "other";
const KINDS: { id: Kind; size: number; name: string; test: RegExp }[] = [
  { id: "lower", size: 26, name: "small letters", test: /^[a-z]$/ },
  { id: "upper", size: 26, name: "capital letters", test: /^[A-Z]$/ },
  { id: "digit", size: 10, name: "digits", test: /^[0-9]$/ },
  { id: "symbol", size: 33, name: "signs and spaces", test: /^[ -~]$/ },
  { id: "other", size: 100, name: "letters outside English", test: /^[^]+$/u },
];

export function kindsIn(text: string): Record<Kind, number> {
  const out: Record<Kind, number> = { lower: 0, upper: 0, digit: 0, symbol: 0, other: 0 };
  for (const c of chars(text)) out[KINDS.find((k) => k.test.test(c))!.id]++;
  return out;
}

/** Upper limit of the search space: every character picked at random from the kinds in use. */
export function searchSpace(text: string): { bits: number; pool: number; length: number; kinds: string } {
  const counts = kindsIn(text);
  const used = KINDS.filter((k) => counts[k.id] > 0);
  const pool = used.reduce((n, k) => n + k.size, 0);
  const length = chars(text).length;
  return { bits: length ? Math.floor(length * Math.log2(pool)) : 0, pool, length, kinds: listText(used.map((k) => k.name)) };
}

/* ── Rules ───────────────────────────────────────────────────────────────── */

export type RuleResult = { rule: PasswordRule; ok: boolean; detail: string };

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function check(rule: PasswordRule, text: string, words: string[]): [boolean, string] {
  const n = rule.value ?? 0;
  const length = chars(text).length;
  const kinds = kindsIn(text);
  const least = (id: Kind, one: string, many: string): [boolean, string] => [kinds[id] >= (rule.value ?? 1), `It has ${count(kinds[id], one, many)}.`];
  switch (rule.id) {
    case "minLength":
      return [length >= n, length >= n ? `It has ${count(length, "character")}.` : `It has ${count(length, "character")}, ${n - length} too few.`];
    case "maxLength":
      return [length <= n, length <= n ? `It has ${count(length, "character")}.` : `It has ${count(length, "character")}, ${length - n} too many.`];
    case "maxRepeat": {
      const run = repeatIn(text);
      const size = chars(run).length;
      return size > (rule.value ?? 2) ? [false, `"${run}" repeats one character ${size} times.`] : [true, size > 1 ? `At most ${size} of the same in a row.` : "No character repeats in a row."];
    }
    case "noSequence": {
      const run = sequenceIn(text, rule.value ?? 4);
      return run ? [false, `"${run}" is a run on the keyboard, the alphabet or the number row.`] : [true, "No simple run found."];
    }
    case "notCommon": {
      const base = commonBase(text);
      return base ? [false, `It is built from "${base}", one of the first guesses.`] : [true, "Not on the short list of this page. Real lists hold millions."];
    }
    case "noWords": {
      const [a, b] = [text.toLowerCase(), unswap(text.toLowerCase())];
      const hit = words.find((w) => a.includes(w.toLowerCase()) || b.includes(w.toLowerCase()));
      return hit ? [false, `It contains "${hit}".`] : [true, "None of the listed words found."];
    }
    case "minUnique": {
      const different = new Set(chars(text)).size;
      return [different >= n, `It uses ${count(different, "different character")}.`];
    }
    case "minKinds": {
      const used = [kinds.lower + kinds.other > 0, kinds.upper > 0, kinds.digit > 0, kinds.symbol > 0].filter(Boolean).length;
      return [used >= n, `It uses ${used} of 4 kinds: small letters, capitals, digits and signs.`];
    }
    case "upper":
      return least("upper", "capital letter", "capital letters");
    case "lower":
      return least("lower", "small letter", "small letters");
    case "digit":
      return least("digit", "digit", "digits");
    case "symbol":
      return least("symbol", "sign or space", "signs or spaces");
    default:
      return [true, ""];
  }
}

export type PasswordReport = { results: RuleResult[]; passed: number; space: ReturnType<typeof searchSpace>; pattern: boolean };

/** null for an empty box. Unknown rule ids are left out; the checker reports them. */
export function passwordReport(props: PasswordCheckProps, text: string): PasswordReport | null {
  if (!text) return null;
  const results = (props.rules ?? [])
    .filter((r) => RULE_IDS.includes(r.id))
    .map((rule): RuleResult => {
      const [ok, detail] = check(rule, text, props.words ?? []);
      return { rule, ok, detail };
    });
  const pattern = !!commonBase(text) || !!sequenceIn(text) || chars(repeatIn(text)).length > 2;
  return { results, passed: results.filter((r) => r.ok).length, space: searchSpace(text), pattern };
}

/* ── Check for the writer tools ──────────────────────────────────────────── */

export function passwordProblems(props: PasswordCheckProps): string[] {
  const out: string[] = [];
  const rules = props.rules ?? [];
  if (!rules.length) out.push("has no rules");
  const seen = new Map<string, PasswordRule>();
  for (const r of rules) {
    if (!RULE_IDS.includes(r.id)) {
      out.push(`rule "${r.id}" is not known. Known: ${RULE_IDS.join(", ")}`);
      continue;
    }
    if (seen.has(r.id)) out.push(`rule "${r.id}" is there twice`);
    seen.set(r.id, r);
    if (!r.label) out.push(`rule "${r.id}" has no label`);
    if (!r.source && !props.url) out.push(`rule "${r.id}" has no source, and the page has no url`);
    if (r.value === undefined ? NEEDS_VALUE.includes(r.id) : !(Number.isInteger(r.value) && r.value > 0)) out.push(`rule "${r.id}" needs a whole number as value`);
    if (r.id === "minKinds" && (r.value ?? 0) > 4) out.push('rule "minKinds" can ask for 4 kinds at most');
    if (r.id === "noSequence" && r.value !== undefined && r.value < 3) out.push('rule "noSequence" needs a value of 3 or more, or it hits normal words');
  }
  const [min, max] = [seen.get("minLength")?.value, seen.get("maxLength")?.value];
  if (min !== undefined && max !== undefined && min > max) out.push("minLength is above maxLength");
  if (seen.has("noWords") && !props.words?.length) out.push('rule "noWords" needs the words prop');
  if (props.words?.length && !seen.has("noWords")) out.push('words is set, but there is no "noWords" rule');
  for (const w of props.words ?? []) if (String(w).trim().length < 3) out.push(`word "${w}" is too short, it would hit almost anything`);
  return out;
}
