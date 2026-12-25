"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Zone = { upTo: number; label: string; note?: string; tone?: "low" | "mid" | "high" };

export type StatSliderProps = {
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  default?: number;
  /** "zones" = show which band the value lands in; "formula" = linear a*x+b output. */
  mode?: "zones" | "formula";
  zones?: Zone[];
  /** formula mode */
  coeff?: number; // a
  intercept?: number; // b
  outputLabel?: string;
  outputUnit?: string;
  outputPrefix?: string;
};

const TONE: Record<string, string> = {
  low: "border-green-500/50 bg-green-500/10 text-foreground",
  mid: "border-amber-500/50 bg-amber-500/10 text-foreground",
  high: "border-red-500/50 bg-red-500/10 text-foreground",
};

export function StatSlider(props: StatSliderProps) {
  const {
    label, min, max, step = 1, unit = "", mode = "zones", zones = [],
    coeff = 1, intercept = 0, outputLabel = "Result", outputUnit = "", outputPrefix = "",
  } = props;
  const [val, setVal] = useState(props.default ?? Math.round((min + max) / 2));

  const zone =
    mode === "zones" ? zones.find((z) => val <= z.upTo) ?? zones[zones.length - 1] : undefined;
  const output = mode === "formula" ? coeff * val + intercept : 0;

  return (
    <div className="not-prose rounded-[--radius] border border-border bg-surface-1 p-5 sm:p-6">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <label htmlFor="stat-slider" className="text-sm font-medium text-foreground">
          {label}
        </label>
        <span className="text-lg font-bold tabular-nums text-accent">
          {val.toLocaleString()}
          {unit && <span className="ml-0.5 text-sm font-normal text-muted-foreground">{unit}</span>}
        </span>
      </div>
      <input
        id="stat-slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-3 accent-[color:var(--accent)]"
      />
      <div className="mt-1 flex justify-between text-xs text-muted-foreground">
        <span>{min.toLocaleString()}{unit}</span>
        <span>{max.toLocaleString()}{unit}</span>
      </div>

      {mode === "zones" && zone && (
        <div className={cn("mt-4 rounded-[--radius] border px-4 py-3 text-sm", TONE[zone.tone ?? "mid"])}>
          <span className="font-semibold">{zone.label}</span>
          {zone.note && <span className="text-muted-foreground"> — {zone.note}</span>}
        </div>
      )}
      {mode === "formula" && (
        <div className="mt-4 rounded-[--radius] border border-accent/40 bg-accent-50/40 px-4 py-3 text-sm">
          <span className="text-muted-foreground">{outputLabel}: </span>
          <span className="font-bold tabular-nums text-foreground">
            {outputPrefix}
            {output.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            {outputUnit && ` ${outputUnit}`}
          </span>
        </div>
      )}
    </div>
  );
}
