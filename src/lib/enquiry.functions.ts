import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { enquirySchema, findProduct } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const product = findProduct(data.product)?.label ?? data.product;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      kind: data.kind,
      name: data.name,
      business_name: data.businessName || null,
      phone: data.phone,
      business_type: data.businessType,
      product,
      message: data.message || null,
    });
    if (error) {
      console.error("Could not save enquiry:", error.message);
      return { ok: false };
    }
    if (data.trap) return { ok: true }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: data.kind === "waitlist" ? "New waitlist sign-up" : "New website enquiry",
        text: [
          `Name: ${data.name}`,
          `Business: ${data.businessName || "Not given"}`,
          `Phone: ${data.phone}`,
          `Business type: ${data.businessType}`,
          `Product: ${product}`,
          "",
          data.message || "No message",
        ].join("\n"),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    return { ok: true };
  });
