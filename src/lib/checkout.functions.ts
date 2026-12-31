import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

import { PLANS } from "@/content/site";

const checkoutInput = z.object({
  planId: z.enum(["juno-starter", "juno-pro"]),
  billing: z.enum(["monthly", "yearly"]),
});

const checkoutResponse = z.object({ id: z.string(), url: z.string().url() });
const stripeErrorResponse = z.object({
  error: z.object({ message: z.string().optional() }),
});

function requireStripeSecret() {
  const secretKey = process.env["STRIPE_SECRET_KEY"];
  if (!secretKey) {
    console.error("Stripe checkout is not configured: STRIPE_SECRET_KEY is missing");
    throw new Error("Stripe checkout is not configured");
  }
  return secretKey;
}

export const createStripeCheckoutSession = createServerFn({ method: "POST" })
  .validator((data) => checkoutInput.parse(data))
  .handler(async ({ data }) => {
    const secretKey = requireStripeSecret();

    const configuredSiteUrl =
      process.env["PUBLIC_APP_URL"] ??
      (import.meta.env.DEV ? new URL(getRequest().url).origin : undefined);
    if (!configuredSiteUrl) {
      console.error("Stripe checkout is not configured: PUBLIC_APP_URL is missing");
      throw new Error("Stripe checkout is not configured");
    }

    const siteUrl = new URL(configuredSiteUrl);
    const isLocalDevelopment =
      import.meta.env.DEV && ["localhost", "127.0.0.1"].includes(siteUrl.hostname);
    if (siteUrl.protocol !== "https:" && !(isLocalDevelopment && siteUrl.protocol === "http:")) {
      console.error("Stripe checkout requires an HTTPS PUBLIC_APP_URL outside local development");
      throw new Error("Stripe checkout is not configured");
    }

    const plan = PLANS.find((item) => item.id === data.planId);
    if (!plan) {
      throw new Error("The selected plan is unavailable");
    }

    const successUrl = new URL("/checkout/success", siteUrl.origin);
    const successUrlWithSessionId = `${successUrl.toString()}?session_id={CHECKOUT_SESSION_ID}`;

    const params = new URLSearchParams({
      mode: "subscription",
      "payment_method_types[0]": "card",
      "line_items[0][price_data][currency]": "inr",
      "line_items[0][price_data][unit_amount]": String(plan.pricePaise[data.billing]),
      "line_items[0][price_data][product_data][name]": `Juno AI ${plan.name} (${data.billing})`,
      "line_items[0][price_data][recurring][interval]":
        data.billing === "monthly" ? "month" : "year",
      "line_items[0][quantity]": "1",
      "metadata[plan_id]": plan.id,
      "metadata[billing_period]": data.billing,
      "subscription_data[metadata][plan_id]": plan.id,
      "subscription_data[metadata][billing_period]": data.billing,
      success_url: successUrlWithSessionId,
      cancel_url: new URL("/cart", siteUrl.origin).toString(),
    });

    const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    });
    const payload: unknown = await response.json();

    if (!response.ok) {
      const stripeError = stripeErrorResponse.safeParse(payload);
      console.error("Stripe checkout session creation failed", {
        status: response.status,
        message: stripeError.success ? stripeError.data.error.message : "Invalid Stripe response",
      });
      throw new Error("Could not create a Stripe checkout session");
    }

    const session = checkoutResponse.safeParse(payload);
    if (!session.success) {
      console.error("Stripe returned an invalid checkout session response");
      throw new Error("Could not create a Stripe checkout session");
    }

    const { recordCheckoutStarted } = await import("./mysql.server");
    await recordCheckoutStarted({
      sessionId: session.data.id,
      planId: plan.id,
      billing: data.billing,
      amountMinor: plan.pricePaise[data.billing],
      currency: "inr",
    });

    return { url: session.data.url };
  });

const sessionIdSchema = z.string().regex(/^cs_(?:test|live)_[A-Za-z0-9]+$/);
const checkoutStatusResponse = z.object({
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

export const verifyStripeCheckoutSession = createServerFn({ method: "POST" })
  .validator((data) => z.object({ sessionId: sessionIdSchema }).parse(data))
  .handler(async ({ data }) => {
    const secretKey = requireStripeSecret();
    const response = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(data.sessionId)}`,
      { headers: { Authorization: `Bearer ${secretKey}` } },
    );
    const payload: unknown = await response.json();

    if (!response.ok) {
      const stripeError = stripeErrorResponse.safeParse(payload);
      console.error("Stripe checkout session verification failed", {
        status: response.status,
        message: stripeError.success ? stripeError.data.error.message : "Invalid Stripe response",
      });
      throw new Error("Could not verify the Stripe checkout session");
    }

    const session = checkoutStatusResponse.safeParse(payload);
    if (!session.success) {
      console.error("Stripe returned an invalid checkout status response");
      throw new Error("Could not verify the Stripe checkout session");
    }

    const paid = session.data.status === "complete" && session.data.payment_status !== "unpaid";
    const paymentStatus =
      session.data.status === "expired" ? "expired" : paid ? session.data.payment_status : "unpaid";
    const { recordVerifiedCheckout } = await import("./mysql.server");
    await recordVerifiedCheckout({
      sessionId: data.sessionId,
      subscriptionId: session.data.subscription ?? null,
      customerEmail: session.data.customer_details?.email ?? null,
      planId: session.data.metadata.plan_id,
      billing: session.data.metadata.billing_period,
      amountMinor: session.data.amount_total,
      currency: session.data.currency,
      paymentStatus,
    });

    return {
      paid,
      planId: session.data.metadata.plan_id,
      billing: session.data.metadata.billing_period,
    };
  });
