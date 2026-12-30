import { createFileRoute, Link } from "@tanstack/react-router";

import { CheckoutButton } from "@/components/site/checkout-button";
import { useCart } from "@/components/site/cart-store";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cart")({
  head: () => seo("Your cart | United Technologies"),
  component: CartPage,
});

function CartPage() {
  const { item, hydrated, clearCart } = useCart();

  if (!hydrated) {
    return (
      <section className="shell py-16">
        <p role="status" className="text-muted-foreground">
          Loading your cart…
        </p>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="shell py-16 md:py-24">
        <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8 text-center md:p-12">
          <h1 className="text-3xl leading-tight md:text-4xl">Your cart is empty</h1>
          <p className="mt-4 text-muted-foreground">
            Choose a Juno AI plan and billing period to add it to your cart.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/pricing">View plans</Link>
          </Button>
        </div>
      </section>
    );
  }

  const plan = PLANS.find((candidate) => candidate.id === item.planId);
  if (!plan) {
    return (
      <section className="shell py-16">
        <div className="mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center">
          <h1 className="text-2xl">This cart item is no longer available</h1>
          <Button size="lg" className="mt-6" onClick={clearCart}>
            Clear cart
          </Button>
        </div>
      </section>
    );
  }

  const billingPeriod = item.billing === "monthly" ? "month" : "year";

  return (
    <section className="shell py-12 md:py-16">
      <h1 className="text-3xl leading-tight md:text-4xl">Your cart</h1>
      <p className="mt-3 text-muted-foreground">
        Review your plan and billing period before continuing to secure payment.
      </p>
      <div className="mt-8 grid items-start gap-6 md:grid-cols-[1.4fr_0.8fr]">
        <article className="rounded-2xl border bg-card p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Juno AI subscription</p>
              <h2 className="mt-1 text-2xl">{plan.name}</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={clearCart}>
              Remove
            </Button>
          </div>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-semibold tabular-nums">{plan.price[item.billing]}</span>
            <span className="text-muted-foreground">per {billingPeriod}</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Renews automatically every {billingPeriod}.
          </p>
          <ul className="mt-6 space-y-2 border-t pt-5 text-sm text-muted-foreground">
            {plan.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>

        <aside className="rounded-2xl border bg-card p-6 md:p-8">
          <h2 className="text-xl">Order summary</h2>
          <div className="mt-5 flex justify-between gap-4 border-t pt-5">
            <span>
              {plan.name} ({item.billing})
            </span>
            <span className="font-semibold tabular-nums">{plan.price[item.billing]}</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Billed once per {billingPeriod} as a recurring subscription. Pay securely by card with
            Stripe.
          </p>
          <CheckoutButton planId={plan.id} planName={plan.name} billing={item.billing} />
          <Button asChild variant="link" className="mt-3 w-full">
            <Link to="/pricing">Change plan or billing period</Link>
          </Button>
        </aside>
      </div>
    </section>
  );
}
