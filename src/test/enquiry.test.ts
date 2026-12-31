import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry";

const valid = {
  name: "Priya",
  email: "priya@example.com",
  businessName: "",
  phone: "+91 78455 17357",
  businessType: "Salons",
  product: "juno-ai",
  message: "",
  trap: "",
};

describe("enquiry form rules", () => {
  it("accepts an Indian phone number, with business name and message left empty", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it.each(["juno-starter", "juno-pro"])("accepts the %s plan", (product) => {
    expect(enquirySchema.safeParse({ ...valid, product }).success).toBe(true);
  });

  it.each([
    ["name", " "],
    ["email", "not-an-email"],
    ["phone", "12345"],
    ["phone", "call me please"],
    ["businessType", ""],
    ["product", "whatsapp-automation"],
  ])("rejects %s = %j", (field, value) => {
    const result = enquirySchema.safeParse({ ...valid, [field]: value });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual([field]);
  });
});
