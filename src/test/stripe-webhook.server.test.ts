import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";

import { verifyStripeWebhookSignature } from "@/lib/stripe-webhook.server";

describe("Stripe webhook signature verification", () => {
  it("accepts a fresh signature for the exact raw payload", () => {
    const now = Date.now();
    const timestamp = Math.floor(now / 1000);
    const payload = '{"type":"checkout.session.completed"}';
    const secret = "whsec_test_secret";
    const signature = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest("hex");

    expect(
      verifyStripeWebhookSignature(payload, `t=${timestamp},v1=${signature}`, secret, now),
    ).toBe(true);
    expect(
      verifyStripeWebhookSignature(`${payload} `, `t=${timestamp},v1=${signature}`, secret, now),
    ).toBe(false);
  });

  it("rejects missing and expired signatures", () => {
    const now = Date.now();
    const timestamp = Math.floor(now / 1000) - 301;
    const payload = "{}";
    const signature = createHmac("sha256", "whsec_test_secret")
      .update(`${timestamp}.${payload}`)
      .digest("hex");

    expect(verifyStripeWebhookSignature(payload, null, "whsec_test_secret", now)).toBe(false);
    expect(
      verifyStripeWebhookSignature(
        payload,
        `t=${timestamp},v1=${signature}`,
        "whsec_test_secret",
        now,
      ),
    ).toBe(false);
  });
});
