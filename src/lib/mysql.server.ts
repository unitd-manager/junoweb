import mysql from "mysql2/promise";
import type { Pool, ResultSetHeader } from "mysql2/promise";

export type ContactEmailStatus = "sent" | "failed";
export type PaymentStatus = "pending" | "paid" | "unpaid" | "no_payment_required" | "expired";

type ContactEnquiry = {
  name: string;
  email: string;
  businessName: string | null;
  phone: string;
  businessType: string;
  product: string;
  message: string | null;
};

type CheckoutStarted = {
  sessionId: string;
  planId: "juno-starter" | "juno-pro";
  billing: "monthly" | "yearly";
  amountMinor: number;
  currency: string;
};

type VerifiedCheckout = CheckoutStarted & {
  subscriptionId: string | null;
  customerEmail: string | null;
  paymentStatus: Exclude<PaymentStatus, "pending">;
};

let pool: Pool | undefined;

function getPool() {
  if (pool) return pool;

  const host = process.env["MYSQL_HOST"];
  const database = process.env["MYSQL_DATABASE"];
  const user = process.env["MYSQL_USER"];
  const portValue = process.env["MYSQL_PORT"] ?? "3306";
  const port = Number(portValue);

  if (!host || !database || !user || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      "MySQL is not configured. Set MYSQL_HOST, MYSQL_PORT, MYSQL_DATABASE, and MYSQL_USER.",
    );
  }

  pool = mysql.createPool({
    host,
    port,
    database,
    user,
    password: process.env["MYSQL_PASSWORD"] ?? "",
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    charset: "utf8mb4",
    ...(process.env["MYSQL_SSL"] === "true" ? { ssl: { rejectUnauthorized: true } } : {}),
  });

  return pool;
}

export async function createContactEnquiry(enquiry: ContactEnquiry) {
  const id = crypto.randomUUID();
  await getPool().execute(
    `INSERT INTO contact_enquiries
      (id, name, email, business_name, phone, business_type, product, message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      enquiry.name,
      enquiry.email,
      enquiry.businessName,
      enquiry.phone,
      enquiry.businessType,
      enquiry.product,
      enquiry.message,
    ],
  );
  return id;
}

export async function updateContactEmailStatus(id: string, status: ContactEmailStatus) {
  const [result] = await getPool().execute<ResultSetHeader>(
    "UPDATE contact_enquiries SET email_status = ? WHERE id = ?",
    [status, id],
  );
  if (result.affectedRows !== 1) {
    throw new Error("Could not update the contact enquiry email status");
  }
}

export async function recordCheckoutStarted(checkout: CheckoutStarted) {
  await getPool().execute(
    `INSERT INTO payments
      (stripe_checkout_session_id, plan_id, billing_period, amount_minor, currency, payment_status)
     VALUES (?, ?, ?, ?, ?, 'pending')
     ON DUPLICATE KEY UPDATE
       plan_id = VALUES(plan_id),
       billing_period = VALUES(billing_period),
       amount_minor = VALUES(amount_minor),
       currency = VALUES(currency)`,
    [
      checkout.sessionId,
      checkout.planId,
      checkout.billing,
      checkout.amountMinor,
      checkout.currency,
    ],
  );
}

export async function recordVerifiedCheckout(checkout: VerifiedCheckout) {
  const paidAt =
    checkout.paymentStatus === "paid" || checkout.paymentStatus === "no_payment_required"
      ? new Date()
      : null;
  await getPool().execute(
    `INSERT INTO payments
      (stripe_checkout_session_id, stripe_subscription_id, customer_email, plan_id,
       billing_period, amount_minor, currency, payment_status, paid_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       stripe_subscription_id = VALUES(stripe_subscription_id),
       customer_email = COALESCE(VALUES(customer_email), customer_email),
       plan_id = VALUES(plan_id),
       billing_period = VALUES(billing_period),
       amount_minor = VALUES(amount_minor),
       currency = VALUES(currency),
       payment_status = VALUES(payment_status),
       paid_at = COALESCE(VALUES(paid_at), paid_at)`,
    [
      checkout.sessionId,
      checkout.subscriptionId,
      checkout.customerEmail,
      checkout.planId,
      checkout.billing,
      checkout.amountMinor,
      checkout.currency.toLowerCase(),
      checkout.paymentStatus,
      paidAt,
    ],
  );
}
