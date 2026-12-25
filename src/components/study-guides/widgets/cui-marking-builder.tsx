"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import data from "@/content/cui-marking-data.json";

/**
 * CUI Marking Builder: pick CUI categories (Basic or Specified) and limited
 * dissemination controls, get the banner and portion marking under the
 * federal CUI Marking Handbook rules or the DoD rules. The rules and the
 * category list come from src/content/cui-marking-data.json, compiled from
 * the NARA CUI Registry and DoD guidance (see its `sources`).
 */

type Category = {
  name: string;
  marking: string;
  basic: boolean;
  specified: boolean;
  group?: string;
  url?: string;
};
type Ldc = { code: string; name: string; note?: string; portion?: string; format?: string };
type Rules = {
  bannerOrder?: string;
  basicInBanner?: string;
  dod?: string;
  portion?: string;
  federalBanner?: { specified?: boolean; basic?: string };
  dodBanner?: {
    specified?: boolean;
    basic?: boolean;
    categoriesInDesignationIndicator?: boolean;
    ldcs?: boolean;
  };
  ldcOrder?: string[];
};
type Data = {
  lastChecked: string;
  sources: Array<{ label: string; url: string }>;
  categories: Category[];
  ldcs: Ldc[];
  rules: Rules;
};

const D = data as unknown as Data;

const LIST_LDCS = new Set(D.ldcs.filter((l) => l.format?.includes("[USA, LIST]")).map((l) => l.code));

type Picked = Record<string, "basic" | "specified">;

export function CuiMarkingBuilder() {
  const [mode, setMode] = useState<"federal" | "dod">("federal");
  const [picked, setPicked] = useState<Picked>({});
  const [ldcs, setLdcs] = useState<string[]>([]);
  const [relTo, setRelTo] = useState("USA, GBR");
  const [showBasic, setShowBasic] = useState(D.rules.federalBanner?.basic === "required");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState("");

  const cats = useMemo(
    () => [...D.categories].sort((a, b) => a.name.localeCompare(b.name)),
    [],
  );
  const filtered = q.trim()
    ? cats.filter((c) => `${c.name} ${c.marking} ${c.group ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()))
    : cats;

  const toggleCat = (c: Category) =>
    setPicked((p) => {
      const n = { ...p };
      if (n[c.marking]) delete n[c.marking];
      else n[c.marking] = c.specified && !c.basic ? "specified" : "basic";
      return n;
    });
  const setKind = (c: Category, kind: "basic" | "specified") => setPicked((p) => ({ ...p, [c.marking]: kind }));
  const toggleLdc = (code: string) =>
    setLdcs((l) => (l.includes(code) ? l.filter((x) => x !== code) : [...l, code]));

  const result = useMemo(() => {
    const sp = Object.entries(picked)
      .filter(([, k]) => k === "specified")
      .map(([m]) => `SP-${m}`)
      .sort();
    const basic = Object.entries(picked)
      .filter(([, k]) => k === "basic")
      .map(([m]) => m)
      .sort();
    const order = D.rules.ldcOrder ?? D.ldcs.map((l) => l.code);
    const sorted = [...ldcs].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const list = relTo.toUpperCase().replace(/\s*,\s*/g, ", ").trim();
    // REL TO and DISPLAY ONLY carry a country list ("[USA, LIST]" in the Registry format).
    const withList = (code: string, mark: string) =>
      LIST_LDCS.has(code) && list ? `${mark} ${list}` : mark;
    const ldcBanner = sorted.map((c) => withList(c, c));
    const ldcPortion = sorted.map((c) => withList(c, D.ldcs.find((l) => l.code === c)?.portion ?? c));

    const join = (cats: string[], ldcMarks: string[]) => {
      const parts = ["CUI"];
      if (cats.length) parts.push(cats.join("/"));
      if (ldcMarks.length) parts.push(ldcMarks.join("/"));
      return parts.join("//");
    };

    if (mode === "federal") {
      const fb = D.rules.federalBanner ?? { specified: true, basic: "optional" };
      const bannerCats = [
        ...(fb.specified !== false ? sp : []),
        ...(fb.basic === "required" || (fb.basic === "optional" && showBasic) ? basic : []),
      ];
      return {
        banner: join(bannerCats, ldcBanner),
        portion: `(${join(bannerCats, ldcPortion)})`,
        designation: [] as string[],
        nothing: !sp.length && !basic.length,
      };
    }

    // DoD: generic "CUI" banner; categories and LDCs go in the designation indicator block.
    const db = D.rules.dodBanner ?? {};
    const bannerCats = [...(db.specified ? sp : []), ...(db.basic ? basic : [])];
    const ldcInBanner = db.ldcs !== false;
    const designation: string[] = [];
    if (db.categoriesInDesignationIndicator !== false && (sp.length || basic.length)) {
      designation.push(`CUI Category: ${[...sp, ...basic].map((m) => m.replace(/^SP-/, "")).join(", ")}`);
    }
    if (!ldcInBanner && ldcBanner.length) {
      designation.push(`Distribution/Dissemination Control: ${ldcBanner.join(", ")}`);
    }
    return {
      banner: join(bannerCats, ldcInBanner ? ldcBanner : []),
      portion: "(CUI)",
      designation,
      nothing: !sp.length && !basic.length,
    };
  }, [picked, ldcs, relTo, mode, showBasic]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      /* clipboard blocked: the text is still selectable */
    }
  };

  const pill = (on: boolean) =>
    `rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
      on ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
    }`;

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-lg font-semibold text-foreground">CUI Marking Builder</p>
        <div className="flex gap-1.5" role="group" aria-label="Rule set">
          <button type="button" className={pill(mode === "federal")} onClick={() => setMode("federal")}>
            Federal (NARA)
          </button>
          <button type="button" className={pill(mode === "dod")} onClick={() => setMode("dod")}>
            DoD
          </button>
        </div>
      </div>

      {/* Result first: what the user came for */}
      <div className="mt-4 rounded-[--radius] border border-border bg-background p-4">
        <div className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">Banner marking</div>
        <div className="mt-1 flex items-center justify-between gap-3">
          <code className="break-all font-mono text-lg font-bold text-foreground">{result.banner}</code>
          <button
            type="button"
            onClick={() => copy(result.banner)}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-medium hover:border-foreground"
            aria-label="Copy banner marking"
          >
            {copied === result.banner ? <Check className="size-3.5" /> : <Copy className="size-3.5" />} Copy
          </button>
        </div>
        <div className="mt-3 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
          Portion marking
        </div>
        <code className="mt-1 block break-all font-mono text-sm text-foreground">{result.portion}</code>
        {result.designation.length > 0 && (
          <>
            <div className="mt-3 text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
              Designation indicator block (first page)
            </div>
            {result.designation.map((line) => (
              <code key={line} className="mt-1 block break-all font-mono text-sm text-foreground">
                {line}
              </code>
            ))}
          </>
        )}
        {result.nothing && (
          <p className="mt-3 text-xs text-muted-foreground">Pick one or more categories below to build a marking.</p>
        )}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <p className="text-sm font-semibold text-foreground">1. CUI categories</p>
          <label className="mt-2 flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1.5">
            <Search className="size-3.5 text-muted-foreground" aria-hidden />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search categories (e.g. privacy, export)"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <ul className="mt-2 max-h-72 overflow-y-auto rounded-md border border-border bg-background">
            {filtered.map((c) => {
              const on = !!picked[c.marking];
              return (
                <li key={c.marking} className="flex flex-wrap items-center gap-2 border-b border-border px-2.5 py-2 last:border-b-0">
                  <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" checked={on} onChange={() => toggleCat(c)} className="accent-[var(--accent)]" />
                    <span className="truncate text-foreground">{c.name}</span>
                    <code className="text-xs text-muted-foreground">{c.marking}</code>
                  </label>
                  {on && c.basic && c.specified && (
                    <span className="flex gap-1">
                      <button type="button" className={pill(picked[c.marking] === "basic")} onClick={() => setKind(c, "basic")}>
                        Basic
                      </button>
                      <button
                        type="button"
                        className={pill(picked[c.marking] === "specified")}
                        onClick={() => setKind(c, "specified")}
                      >
                        Specified
                      </button>
                    </span>
                  )}
                  {on && !(c.basic && c.specified) && (
                    <span className="text-[0.7rem] font-semibold text-muted-foreground">
                      {c.specified ? "Specified only" : "Basic only"}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {mode === "federal" && D.rules.federalBanner?.basic === "optional" && (
            <label className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={showBasic}
                onChange={(e) => setShowBasic(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Show Basic categories in the banner (optional; follow your agency&apos;s policy)
            </label>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">2. Limited dissemination controls</p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {D.ldcs.map((l) => (
              <li key={l.code}>
                <label className="flex cursor-pointer items-start gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={ldcs.includes(l.code)}
                    onChange={() => toggleLdc(l.code)}
                    className="mt-1 accent-[var(--accent)]"
                  />
                  <span>
                    <code className="font-semibold text-foreground">{l.code}</code>{" "}
                    <span className="text-muted-foreground">{l.name}</span>
                  </span>
                </label>
                {LIST_LDCS.has(l.code) && ldcs.includes(l.code) && (
                  <input
                    value={relTo}
                    onChange={(e) => setRelTo(e.target.value)}
                    aria-label={`Country codes for ${l.code}`}
                    className="ml-6 mt-1 w-40 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        {mode === "federal" ? (
          <>
            {D.rules.bannerOrder && <p>{D.rules.bannerOrder}</p>}
            {D.rules.basicInBanner && <p>{D.rules.basicInBanner}</p>}
          </>
        ) : (
          D.rules.dod && <p>{D.rules.dod}</p>
        )}
        {D.rules.portion && <p>{D.rules.portion}</p>}
        <p>
          Rules compiled by StudyDex from{" "}
          {D.sources.slice(0, 3).map((s, i) => (
            <span key={s.url}>
              {i > 0 && ", "}
              <a href={s.url} target="_blank" rel="noopener" className="underline">
                {s.label}
              </a>
            </span>
          ))}
          . Last checked {D.lastChecked}. Your agency&apos;s marking guide always wins.
        </p>
      </div>
    </div>
  );
}
