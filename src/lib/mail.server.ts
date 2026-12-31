import nodemailer from "nodemailer";

export async function sendSmtpMail(email: { subject: string; text: string; replyTo?: string }) {
  const host = process.env["SMTP_HOST"];
  const portValue = process.env["SMTP_PORT"];
  const secureValue = process.env["SMTP_SECURE"];
  const user = process.env["SMTP_USER"];
  const password = process.env["SMTP_PASSWORD"];
  const from = process.env["SMTP_FROM"];

  if (!host || !portValue || !secureValue || !user || !password || !from) {
    throw new Error("SMTP configuration is incomplete");
  }

  const port = Number(portValue);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port number");
  }
  if (secureValue !== "true" && secureValue !== "false") {
    throw new Error("SMTP_SECURE must be true or false");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: secureValue === "true",
    auth: {
      user,
      pass: host.toLowerCase() === "smtp.gmail.com" ? password.replace(/\s/g, "") : password,
    },
  });

  try {
    const result = await transporter.sendMail({
      from,
      to: user,
      subject: email.subject,
      text: email.text,
      ...(email.replyTo ? { replyTo: email.replyTo } : {}),
    });
    const recipientAccepted = result.accepted.some(
      (recipient) =>
        (typeof recipient === "string" ? recipient : recipient.address).toLowerCase() ===
        user.toLowerCase(),
    );
    if (!recipientAccepted) {
      throw new Error("SMTP server did not accept the configured recipient");
    }
  } catch (error) {
    console.error(
      "Could not send enquiry email:",
      error instanceof Error ? error.message : String(error),
    );
    throw error;
  }
}
