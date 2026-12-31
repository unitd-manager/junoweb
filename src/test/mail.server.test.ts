import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { createTransport, sendMail } = vi.hoisted(() => {
  const sendMail = vi.fn();
  const createTransport = vi.fn(() => ({ sendMail }));
  return { createTransport, sendMail };
});

vi.mock("nodemailer", () => ({
  default: { createTransport },
}));

import { sendSmtpMail } from "@/lib/mail.server";

describe("SMTP enquiry email", () => {
  beforeEach(() => {
    vi.stubEnv("SMTP_HOST", "smtp.gmail.com");
    vi.stubEnv("SMTP_PORT", "465");
    vi.stubEnv("SMTP_SECURE", "true");
    vi.stubEnv("SMTP_USER", "website@example.com");
    vi.stubEnv("SMTP_PASSWORD", "abcd efgh ijkl mnop");
    vi.stubEnv("SMTP_FROM", "website@example.com");
    sendMail.mockResolvedValue({
      accepted: ["website@example.com"],
      rejected: [],
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("sends the enquiry to the configured SMTP account", async () => {
    await sendSmtpMail({
      subject: "New website enquiry",
      text: "Name: Priya",
      replyTo: "priya@example.com",
    });

    expect(createTransport).toHaveBeenCalledWith({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: "website@example.com", pass: "abcdefghijklmnop" },
    });
    expect(sendMail).toHaveBeenCalledWith({
      from: "website@example.com",
      to: "website@example.com",
      subject: "New website enquiry",
      text: "Name: Priya",
      replyTo: "priya@example.com",
    });
  });

  it("rejects incomplete SMTP configuration instead of reporting success", async () => {
    vi.stubEnv("SMTP_PASSWORD", "");

    await expect(
      sendSmtpMail({ subject: "New website enquiry", text: "Name: Priya" }),
    ).rejects.toThrow("SMTP configuration is incomplete");
    expect(createTransport).not.toHaveBeenCalled();
  });

  it("rejects when the SMTP server does not accept the configured recipient", async () => {
    sendMail.mockResolvedValueOnce({
      accepted: [],
      rejected: ["website@example.com"],
    });

    await expect(
      sendSmtpMail({ subject: "New website enquiry", text: "Name: Priya" }),
    ).rejects.toThrow("SMTP server did not accept the configured recipient");
  });
});
