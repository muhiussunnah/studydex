/**
 * Logic of the order sorter: puts the items a reader ticks back in the official
 * order of the list, and splits them into the rows of a ribbon rack.
 */

export type OrderItem = {
  label: string;
  /** Official number or wording, shown next to the item: 12, "Class A". */
  rank?: string | number;
  note?: string;
  /** Heading the item stands under while picking, for example "Army". Does not change the order. */
  group?: string;
  /** Flat stripes from left to right. Repeat a colour to make its stripe wider. */
  swatches?: string[];
};

/** The order of `items` is the official order, highest or first item on top. */
export type OrderList = { id: string; label: string; items: OrderItem[] };

export type OrderSorterProps = {
  title?: string;
  prompt?: string;
  lists: OrderList[];
  /** Ribbon rack: items per row, 2 to 4. Left out or 1, the result is a plain list. */
  perRow?: number;
  resultLabel?: string;
  /** Text before the count, for example "Ribbons ticked". */
  countLabel?: string;
  url?: string;
  urlLabel?: string;
  footnote?: string;
};

/** The ticked items in official order, whatever order they were ticked in. */
export function inOrder(list: OrderList | undefined, picked: number[]): OrderItem[] {
  const on = new Set(picked);
  return (list?.items ?? []).filter((_, i) => on.has(i));
}

/** Splits items into rows. A row that is not full comes first, as on a uniform. */
export function rackRows<T>(items: T[], perRow: number): T[][] {
  const size = Math.max(1, Math.floor(perRow));
  const short = items.length % size;
  const rows: T[][] = short ? [items.slice(0, short)] : [];
  for (let i = short; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
}

const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export type OrderChoice = { item: OrderItem; index: number };

/** Items that hold every typed word, in their name, note or group; under their group headings. */
export function findItems(list: OrderList | undefined, query = ""): { group?: string; choices: OrderChoice[] }[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  const groups = new Map<string | undefined, OrderChoice[]>([[undefined, []]]);
  (list?.items ?? []).forEach((item, index) => {
    const text = plain([item.label, item.note, item.group].filter(Boolean).join(" "));
    if (!words.every((w) => text.includes(w))) return;
    const key = item.group || undefined;
    groups.set(key, [...(groups.get(key) ?? []), { item, index }]);
  });
  return [...groups].filter(([, choices]) => choices.length).map(([group, choices]) => ({ group, choices }));
}

/** 12 reads "No. 12"; text stays as it was written. */
export const rankText = (rank?: string | number) => (typeof rank === "number" ? `No. ${rank}` : rank);

/* ── Checks and text version for the writer tools ────────────────────────── */

export function orderProblems(props: OrderSorterProps): string[] {
  const out: string[] = [];
  const lists = props.lists ?? [];
  if (!lists.length) out.push("has no lists");
  if (props.perRow !== undefined && ![1, 2, 3, 4].includes(props.perRow)) out.push(`perRow is ${props.perRow}, it can be 1 to 4`);
  const ids = new Set<string>();
  for (const list of lists) {
    const name = list.id ?? list.label ?? "?";
    if (!list.id || !list.label) out.push(`list "${name}" needs an id and a label`);
    if (ids.has(list.id)) out.push(`list id "${list.id}" is used twice`);
    ids.add(list.id);
    const items = list.items ?? [];
    if (items.length < 2) out.push(`list "${name}" has ${items.length ? "only one item" : "no items"}`);
    const labels = new Set<string>();
    let last: { rank: number; label: string } | undefined;
    items.forEach((item, i) => {
      const label = String(item.label ?? "").trim();
      if (!label) out.push(`list "${name}": item ${i + 1} is empty`);
      else if (labels.has(plain(label))) out.push(`list "${name}": "${label}" is there twice`);
      labels.add(plain(label));
      if (typeof item.rank === "number") {
        if (last && item.rank < last.rank) out.push(`list "${name}": "${label}" (rank ${item.rank}) stands below "${last.label}" (rank ${last.rank}), but the list has to be in official order`);
        last = { rank: item.rank, label };
      }
      if (item.swatches === undefined) return;
      if (!Array.isArray(item.swatches) || !item.swatches.length) out.push(`list "${name}": "${label}" has empty swatches`);
      else for (const c of item.swatches) if (!/^#[0-9a-f]{6}$/i.test(String(c))) out.push(`list "${name}": "${label}" has the colour "${c}", write it as #rrggbb`);
    });
  }
  return out;
}

/** What the page shows for these ticks. `items` are names or positions, split by a semicolon. */
export function orderText(props: OrderSorterProps, input: { list?: string; items?: string }): string {
  const lists = props.lists ?? [];
  const list = input.list === undefined ? lists[0] : lists.find((l) => l.id === input.list);
  if (!list) throw new Error(`list "${input.list}" is not one of ${lists.map((l) => l.id).join(", ")}`);
  const picked = String(input.items ?? "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name) => {
      const exact = list.items.findIndex((x) => plain(x.label) === plain(name));
      if (exact > -1) return exact;
      if (/^\d+$/.test(name) && list.items[Number(name) - 1]) return Number(name) - 1;
      const close = list.items.filter((x) => plain(x.label).includes(plain(name))).map((x) => `"${x.label}"`);
      throw new Error(`"${name}" is not in list "${list.id}"${close.length ? `. Did you mean ${close.slice(0, 3).join(" or ")}?` : ""}`);
    });
  if (!picked.length) return "Nothing ticked.";
  const done = inOrder(list, picked);
  const lines = [`${list.label}: ${done.length} of ${list.items.length}`, ...done.map((x, i) => `${i + 1}. ${[x.label, rankText(x.rank)].filter(Boolean).join(", ")}`)];
  if ((props.perRow ?? 1) > 1) {
    const numbered = rackRows(done.map((_, i) => i + 1), props.perRow!);
    lines.push("Rows, top first:", ...numbered.map((row) => `  ${row.join("  ")}`));
  }
  return lines.join("\n");
}
