"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type ComparisonTableProps = {
  columns: string[];
  rows: string[][];
  /** Column index to highlight (e.g. the "correct" row's key column). */
  highlightRow?: number;
};

export function ComparisonTable({ columns, rows, highlightRow }: ComparisonTableProps) {
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);

  const sorted = useMemo(() => {
    if (sortCol === null) return rows.map((r, i) => ({ r, i }));
    const indexed = rows.map((r, i) => ({ r, i }));
    indexed.sort((a, b) => {
      const av = a.r[sortCol] ?? "";
      const bv = b.r[sortCol] ?? "";
      const an = parseFloat(av.replace(/[^0-9.-]/g, ""));
      const bn = parseFloat(bv.replace(/[^0-9.-]/g, ""));
      const cmp =
        !Number.isNaN(an) && !Number.isNaN(bn) ? an - bn : av.localeCompare(bv);
      return cmp * dir;
    });
    return indexed;
  }, [rows, sortCol, dir]);

  const onSort = (c: number) => {
    if (sortCol === c) setDir((d) => (d === 1 ? -1 : 1));
    else {
      setSortCol(c);
      setDir(1);
    }
  };

  return (
    <div className="not-prose overflow-x-auto rounded-[--radius] border border-border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-surface-2">
            {columns.map((col, c) => (
              <th key={c} className="whitespace-nowrap px-4 py-3 text-left font-semibold text-foreground">
                <button
                  type="button"
                  onClick={() => onSort(c)}
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  {col}
                  {sortCol === c ? (
                    dir === 1 ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5" />
                  ) : (
                    <ArrowUpDown className="size-3.5 opacity-40" />
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map(({ r, i }) => (
            <tr
              key={i}
              className={cn(
                "border-t border-border",
                i === highlightRow ? "bg-accent-50/50" : "even:bg-surface-1 odd:bg-surface-2/40",
              )}
            >
              {r.map((cell, c) => (
                <td
                  key={c}
                  className={cn(
                    "px-4 py-3 align-top text-muted-foreground",
                    c === 0 && "font-medium text-foreground",
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
