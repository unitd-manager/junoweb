import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { verifyStripeWebhookSignature } from "@/lib/stripe-webhook.server";

const stripeEventSchema = z.object({
  type: z.string(),
  data: z.object({ object: z.unknown() }),
});

const checkoutSessionSchema = z.object({
  id: z.string().regex(/^cs_(?:test|live)_[A-Za-z0-9]+$/),
  status: z.enum(["open", "complete", "expired"]),
  payment_status: z.enum(["paid", "unpaid", "no_payment_required"]),
  customer_details: z
    .object({ email: z.string().email().nullable().optional() })
    .nullable()
    .optional(),
  subscription: z.string().nullable().optional(),
  amount_total: z.number().int().nonnegative(),
  currency: z.string().length(3),
  metadata: z.object({
    plan_id: z.enum(["juno-starter", "juno-pro"]),
    billing_period: z.enum(["monthly", "yearly"]),
  }),
});

const handledEventTypes = new Set([
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
  "checkout.session.async_payment_failed",
  "checkout.session.expired",
]);

export const Route = createFileRoute("/api/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["STRIPE_WEBHOOK_SECRET"];
        if (!secret) {
          console.error("Stripe webhook is not configured: STRIPE_WEBHOOK_SECRET is missing");
          return Response.json({ error: "Webhook is not configured" }, { status: 500 });
        }

        const payload = await request.text();
        if (
          !verifyStripeWebhookSignature(payload, request.headers.get("stripe-signature"), secret)
        ) {
          return Response.json({ error: "Invalid Stripe signature" }, { status: 400 });
        }

        let rawEvent: unknown;
        try {
          rawEvent = JSON.parse(payload);
        } catch {
          return Response.json({ error: "Invalid webhook payload" }, { status: 400 });
        }

        const event = stripeEventSchema.safeParse(rawEvent);
        if (!event.success) {
          return Response.json({ error: "Invalid webhook event" }, { status: 400 });
        }
        if (!handledEventTypes.has(event.data.type)) {
          return Response.json({ received: true });
        }

        const session = checkoutSessionSchema.safeParse(event.data.data.object);
        if (!session.success) {
          console.error("Stripe sent an invalid checkout webhook payload", {
            eventType: event.data.type,
          });
          return Response.json({ error: "Invalid checkout session" }, { status: 400 });
        }

        const paymentStatus =
          event.data.type === "checkout.session.expired" || session.data.status === "expired"
            ? "expired"
            : session.data.status === "complete" && session.data.payment_status !== "unpaid"
              ? session.data.payment_status
              : "unpaid";

        try {
          const { recordVerifiedCheckout } = await import("@/lib/mysql.server");
          await recordVerifiedCheckout({
            sessionId: session.data.id,
            subscriptionId: session.data.subscription ?? null,
            customerEmail: session.data.customer_details?.email ?? null,
            planId: session.data.metadata.plan_id,
            billing: session.data.metadata.billing_period,
            amountMinor: session.data.amount_total,
            currency: session.data.currency,
            paymentStatus,
          });
        } catch (error) {
          console.error("Could not persist Stripe checkout webhook", {
            eventType: event.data.type,
            error,
          });
          return Response.json({ error: "Could not record payment" }, { status: 500 });
        }

        return Response.json({ received: true });
      },
    },
  },
});
