CREATE TABLE IF NOT EXISTS contact_enquiries (
  id CHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL,
  business_name VARCHAR(150) NULL,
  phone VARCHAR(25) NOT NULL,
  business_type VARCHAR(60) NOT NULL,
  product VARCHAR(80) NOT NULL,
  message TEXT NULL,
  email_status ENUM('pending', 'sent', 'failed') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contact_enquiries_email_created (email, created_at),
  INDEX idx_contact_enquiries_status_created (email_status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS payments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  stripe_checkout_session_id VARCHAR(255) NOT NULL,
  stripe_subscription_id VARCHAR(255) NULL,
  customer_email VARCHAR(254) NULL,
  plan_id ENUM('juno-starter', 'juno-pro') NOT NULL,
  billing_period ENUM('monthly', 'yearly') NOT NULL,
  amount_minor INT UNSIGNED NOT NULL,
  currency CHAR(3) NOT NULL,
  payment_status ENUM('pending', 'paid', 'unpaid', 'no_payment_required', 'expired')
    NOT NULL DEFAULT 'pending',
  paid_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_payments_checkout_session (stripe_checkout_session_id),
  UNIQUE KEY uq_payments_subscription (stripe_subscription_id),
  INDEX idx_payments_email_created (customer_email, created_at),
  INDEX idx_payments_status_created (payment_status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
