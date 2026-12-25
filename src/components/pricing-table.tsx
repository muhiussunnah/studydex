"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { plans, PRICING_NOTE } from "@/content/pricing";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingTable() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="flex flex-col items-center">
      {/* Billing toggle */}
      <div
        role="group"
        aria-label="Billing period"
        className="mb-10 inline-flex items-center gap-1 rounded-full border border-border bg-surface-1 p-1"
      >
        <button
          type="button"
          onClick={() => setAnnual(false)}
          aria-pressed={!annual}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium transition-colors",
            !annual ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setAnnual(true)}
          aria-pressed={annual}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
            annual ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          Annual
          <span
            className={cn(
              "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
              annual ? "bg-accent-foreground/15 text-accent-foreground" : "bg-accent/15 text-link",
            )}
          >
            Save 25%
          </span>
        </button>
      </div>

      <div className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
        {plans.map((plan) => {
          const price = annual ? plan.priceAnnual : plan.priceMonthly;
          return (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col gap-6 rounded-2xl border p-8",
                plan.featured
                  ? "border-accent/50 bg-surface-1 shadow-[0_20px_60px_-30px_rgb(var(--glow)/0.7)]"
                  : "border-border bg-surface-1",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Most popular
                </span>
              )}
              <div>
                <h3 className="text-h3 font-display">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold">
                  ${price % 1 === 0 ? price : price.toFixed(2)}
                </span>
                <span className="text-muted-foreground">/ month</span>
              </div>
              <Link
                href={plan.href}
                className={buttonVariants({
                  variant: plan.featured ? "primary" : "outline",
                  size: "lg",
                  className: "w-full",
                })}
              >
                {plan.cta}
              </Link>
              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-link" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">{PRICING_NOTE}</p>
    </div>
  );
}
