import { beforeEach, describe, expect, it, vi } from "vitest";

const { createPool, execute } = vi.hoisted(() => ({
  createPool: vi.fn(),
  execute: vi.fn(),
}));

vi.mock("mysql2/promise", () => ({
  default: { createPool },
}));

describe("MySQL persistence", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("MYSQL_HOST", "127.0.0.1");
    vi.stubEnv("MYSQL_PORT", "3306");
    vi.stubEnv("MYSQL_DATABASE", "juno_business");
    vi.stubEnv("MYSQL_USER", "root");
    vi.stubEnv("MYSQL_PASSWORD", "");
    createPool.mockReturnValue({ execute });
    execute.mockResolvedValue([{ affectedRows: 1 }, []]);
    createPool.mockClear();
    execute.mockClear();
  });

  it("stores the submitted contact enquiry fields", async () => {
    const { createContactEnquiry } = await import("@/lib/mysql.server");

    const id = await createContactEnquiry({
      name: "Priya",
      email: "priya@example.com",
      businessName: null,
      phone: "+91 78455 17357",
      businessType: "Salons",
      product: "Juno AI Pro",
      message: "Please contact me",
    });

    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    expect(execute).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO contact_enquiries"), [
      id,
      "Priya",
      "priya@example.com",
      null,
      "+91 78455 17357",
      "Salons",
      "Juno AI Pro",
      "Please contact me",
    ]);
  });

  it("records checkout attempts idempotently by Stripe session", async () => {
    const { recordCheckoutStarted } = await import("@/lib/mysql.server");

    await recordCheckoutStarted({
      sessionId: "cs_test_123456",
      planId: "juno-pro",
      billing: "yearly",
      amountMinor: 1198800,
      currency: "inr",
    });

    expect(execute).toHaveBeenCalledWith(expect.stringContaining("ON DUPLICATE KEY UPDATE"), [
      "cs_test_123456",
      "juno-pro",
      "yearly",
      1198800,
      "inr",
    ]);
  });
});
