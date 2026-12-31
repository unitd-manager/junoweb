import { createServerFn } from "@tanstack/react-start";

import { enquirySchema, findProduct } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const product = findProduct(data.product)?.label ?? data.product;
    if (data.trap) return { ok: true };
    const { createContactEnquiry, updateContactEmailStatus } = await import("./mysql.server");
    const enquiryId = await createContactEnquiry({
      name: data.name,
      email: data.email,
      businessName: data.businessName || null,
      phone: data.phone,
      businessType: data.businessType,
      product,
      message: data.message || null,
    });

    const email = {
      subject: "New website enquiry",
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Business: ${data.businessName || "Not given"}`,
        `Phone: ${data.phone}`,
        `Business type: ${data.businessType}`,
        `Product: ${product}`,
        "",
        data.message || "No message",
      ].join("\n"),
      replyTo: data.email,
    };

    try {
      const { sendSmtpMail } = await import("./mail.server");
      await sendSmtpMail(email);
    } catch (error) {
      await updateContactEmailStatus(enquiryId, "failed");
      throw error;
    }
    await updateContactEmailStatus(enquiryId, "sent");
    return { ok: true };
  });
