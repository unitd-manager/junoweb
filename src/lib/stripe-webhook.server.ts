import { createHmac, timingSafeEqual } from "node:crypto";

const signatureToleranceSeconds = 300;

export function verifyStripeWebhookSignature(
  payload: string,
  signatureHeader: string | null,
  secret: string,
  now = Date.now(),
) {
  if (!signatureHeader) return false;

  const parts = signatureHeader.split(",");
  const timestampPart = parts.find((part) => part.startsWith("t="));
  const timestamp = Number(timestampPart?.slice(2));
  if (
    !Number.isInteger(timestamp) ||
    Math.abs(Math.floor(now / 1000) - timestamp) > signatureToleranceSeconds
  ) {
    return false;
  }

  const expected = createHmac("sha256", secret).update(`${timestamp}.${payload}`).digest();
  const signatures = parts
    .filter((part) => part.startsWith("v1="))
    .map((part) => part.slice(3))
    .filter((signature) => /^[\da-f]{64}$/i.test(signature))
    .map((signature) => Buffer.from(signature, "hex"));

  return signatures.some(
    (signature) => signature.length === expected.length && timingSafeEqual(signature, expected),
  );
}
