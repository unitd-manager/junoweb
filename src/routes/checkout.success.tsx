import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/components/site/cart-store";
import { BRAND } from "@/content/site";
import { verifyStripeCheckoutSession } from "@/lib/checkout.functions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/checkout/success")({
  validateSearch: (search: Record<string, unknown>) => ({
    session_id: typeof search["session_id"] === "string" ? search["session_id"] : "",
  }),
  head: () => seo("Subscription checkout complete | United Technologies"),
  component: CheckoutSuccess,
});

function CheckoutSuccess() {
  const { session_id: sessionId } = Route.useSearch();
  const { item, clearCart } = useCart();
  const verifySession = useServerFn(verifyStripeCheckoutSession);
  const session = useQuery({
    queryKey: ["stripe-checkout-session", sessionId],
    queryFn: () => verifySession({ data: { sessionId } }),
    enabled: sessionId.length > 0,
  });

  useEffect(() => {
    if (
      session.data?.paid &&
      item?.planId === session.data.planId &&
      item.billing === session.data.billing
    ) {
      clearCart();
    }
  }, [session.data, item, clearCart]);

  if (!sessionId) {
    return (
      <section className="shell py-16 md:py-24">
        <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8 text-center md:p-12">
          <h1 className="text-3xl leading-tight md:text-4xl">No checkout session found</h1>
          <p className="mt-4 text-muted-foreground">Your cart has not been changed.</p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/cart">Return to cart</Link>
          </Button>
        </div>
      </section>
    );
  }

  if (session.isPending) {
    return (
      <section className="shell py-16 md:py-24">
        <p role="status" className="text-center text-muted-foreground">
          Verifying your payment with Stripe…
        </p>
      </section>
    );
  }

  if (session.isError || !session.data?.paid) {
    return (
      <section className="shell py-16 md:py-24">
        <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8 text-center md:p-12">
          <h1 className="text-3xl leading-tight md:text-4xl">Payment not confirmed</h1>
          <p className="mt-4 text-muted-foreground">
            Your cart is unchanged. You can retry checkout or email support if you believe your
            payment went through.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/cart">Return to cart</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                void session.refetch();
              }}
            >
              Check payment again
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={BRAND.emailHref}>Email support</a>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="shell py-16 md:py-24">
      <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8 text-center md:p-12">
        <h1 className="text-3xl leading-tight md:text-4xl">Checkout complete</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Thank you for subscribing to Juno AI. Your purchased plan has been removed from the cart.
          To arrange your account setup, email support using the same email address you used at
          checkout.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href={BRAND.emailHref}>Email support</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/">Return home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
