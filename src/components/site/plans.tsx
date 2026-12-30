import { useState } from "react";

import { AddToCartButton } from "@/components/site/add-to-cart-button";
import { Bullets } from "@/components/site/primitives";
import { PLANS, type Billing } from "@/content/site";
import { cn } from "@/lib/utils";

const BILLING: { id: Billing; label: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

/** Starter and Pro cards with a monthly or yearly price switch. */
export function Plans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <div>
      <div
        role="group"
        aria-label="Billing period"
        className="flex w-fit rounded-lg border bg-background p-1"
      >
        {BILLING.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={billing === option.id}
            onClick={() => setBilling(option.id)}
            className="min-h-11 cursor-pointer rounded-md px-4 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-accent aria-pressed:text-foreground"
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {PLANS.map((plan) => {
          const pro = plan.id === "juno-pro";
          return (
            <article
              key={plan.id}
              className={cn(
                "lift flex flex-col rounded-2xl border bg-background p-6 md:p-8",
                pro && "border-primary/70",
              )}
            >
              <h3 className="text-xl">{plan.name}</h3>
              <p className="mt-2 text-[0.95rem] text-muted-foreground md:min-h-12">
                {plan.bestFor}
              </p>
              <p className="mt-6 flex items-baseline gap-2" aria-live="polite">
                <span className="text-4xl font-semibold tracking-tight tabular-nums md:text-5xl">
                  {plan.price[billing]}
                </span>
                <span className="text-muted-foreground">
                  per {billing === "monthly" ? "month" : "year"}
                </span>
              </p>
              <AddToCartButton planId={plan.id} planName={plan.name} billing={billing} />
              <Bullets items={[...plan.highlights]} className="mt-7 border-t pt-6 text-[0.95rem]" />
            </article>
          );
        })}
      </div>
    </div>
  );
}
