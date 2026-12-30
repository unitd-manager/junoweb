export const BRAND = {
  name: "United Technologies",
  tagline: "Smart software for modern businesses",
  email: "info@unitdtechnologies.com",
  emailHref: "mailto:info@unitdtechnologies.com",
} as const;

export const JUNO_LINKS = [
  { to: "/juno-ai", label: "About Juno AI", blurb: "What it does and who it is for" },
  { to: "/features", label: "Features", blurb: "Bookings, staff, clients and billing" },
  { to: "/pricing", label: "Pricing", blurb: "Starter and Pro plans compared" },
] as const;

/** Business types offered in the contact form. */
export const INDUSTRIES = [
  "Salons",
  "Clinics",
  "Tuition centres",
  "Gyms",
  "Studios",
  "Boutiques",
  "Restaurants",
  "Shops",
  "Kirana stores",
  "PG owners",
  "Real estate agents",
  "Consultants",
  "Service businesses",
];

export type FeatureId =
  "booking" | "appointments" | "staff" | "inquiries" | "clients" | "pos" | "campaigns";

export type Feature = {
  id: FeatureId;
  title: string;
  short: string;
  text: string;
  starter: string;
  pro: string;
};

/** Plan notes repeat the owner's package sheet. */
export const FEATURES: Feature[] = [
  {
    id: "booking",
    title: "Online booking and calendar",
    short: "Customers choose a free time and it lands in your calendar.",
    text: "Customers pick a service and a free time themselves, at any hour. The booking goes straight into your calendar, so nobody has to write it down.",
    starter: "Included",
    pro: "Included",
  },
  {
    id: "appointments",
    title: "Appointments",
    short: "The whole day in view, with reminders sent for you.",
    text: "See who is coming, for what, and with whom. Each customer gets a confirmation, then a reminder 24 hours and 2 hours before the visit.",
    starter: "Confirmation, 24-hour and 2-hour reminders",
    pro: "Same, plus custom sequences",
  },
  {
    id: "staff",
    title: "Staff scheduling",
    short: "Know who is working and who is free.",
    text: "Set working hours for each person and see the week at a glance, so bookings go to someone who is actually there.",
    starter: "Basic, up to 5 staff",
    pro: "Advanced with shift management, up to 15 staff",
  },
  {
    id: "inquiries",
    title: "Inquiries",
    short: "Every question in one list until it is answered.",
    text: "Keep new questions together, see which ones are still waiting, and turn the ready ones into bookings.",
    starter: "Single WhatsApp number",
    pro: "Team inbox with shared WhatsApp",
  },
  {
    id: "clients",
    title: "Client contacts",
    short: "Contact details and past visits, side by side.",
    text: "Each client has one record with their contact details and visits. Your team can greet a regular like a regular, whoever is at the desk.",
    starter: "Customer records",
    pro: "Customer records with advanced tags and notes",
  },
  {
    id: "pos",
    title: "Orders and POS",
    short: "Bill the visit as soon as it is done.",
    text: "Add services and products to one order, take the payment and close the bill at the counter.",
    starter: "Optional add-on, ₹199 per month",
    pro: "Included",
  },
  {
    id: "campaigns",
    title: "Marketing campaigns",
    short: "Give past customers a reason to come back.",
    text: "Send offers, birthday wishes and win-back messages to the customers they suit.",
    starter: "Manual only",
    pro: "Broadcast and segments",
  },
];

export type Billing = "monthly" | "yearly";

export const PLANS = [
  {
    id: "juno-starter",
    name: "Starter",
    bestFor: "Small salons, single-chair businesses, tuition centres and small gyms",
    price: { monthly: "₹499", yearly: "₹5,988" },
    pricePaise: { monthly: 49_900, yearly: 598_800 },
    highlights: [
      "1 location, up to 5 staff",
      "Online booking and calendar",
      "600 WhatsApp messages per month",
      "Confirmation, 24-hour and 2-hour reminders",
      "Google review requests",
      "Email support",
    ],
  },
  {
    id: "juno-pro",
    name: "Pro",
    bestFor: "Growing salons, multi-staff and multi-service centres",
    price: { monthly: "₹999", yearly: "₹11,988" },
    pricePaise: { monthly: 99_900, yearly: 1_198_800 },
    highlights: [
      "1 location, up to 15 staff",
      "POS and billing included",
      "1,500 WhatsApp messages per month",
      "Offers, birthday wishes and win-back messages",
      "Team inbox with shared WhatsApp",
      "Priority email support and an onboarding call",
    ],
  },
] as const;

/** Rows from the owner's "Juno Package" sheet: feature, Starter, Pro. */
export const COMPARISON: { group: string; rows: [string, string, string][] }[] = [
  {
    group: "Plan",
    rows: [
      [
        "Best for",
        "Small salons, single-chair, tuition, small gym",
        "Growing salons, multi-staff, multi-service centres",
      ],
      ["Locations", "1", "1 (extra location +₹399/month)"],
      ["Staff", "Up to 5", "Up to 15"],
    ],
  },
  {
    group: "Bookings and clients",
    rows: [
      ["Online booking and calendar", "Yes", "Yes"],
      ["Customer CRM", "Yes", "Yes, with advanced tags and notes"],
      ["Staff scheduling", "Basic", "Advanced, with shift management"],
      [
        "Automated reminders",
        "Confirmation, 24-hour and 2-hour reminder",
        "Same, plus custom sequences",
      ],
    ],
  },
  {
    group: "WhatsApp and reviews",
    rows: [
      ["WhatsApp credits included", "600 messages/month", "1,500 messages/month"],
      [
        "WhatsApp message types",
        "Utility only (reminders, confirmation, review request)",
        "Utility and limited marketing (offers, birthday, win-back)",
      ],
      ["Google review request", "Yes", "Yes, with automated follow-up"],
      ["Birthday and festival wishes", "No (or charged extra)", "Yes (included in credits)"],
      ["Team inbox, shared WhatsApp", "No (single number)", "Yes"],
    ],
  },
  {
    group: "Sales and growth",
    rows: [
      ["POS and billing software", "Optional add-on, ₹199/month", "Included"],
      ["Memberships and packages", "Basic", "Full (expiry reminders and renewal offers)"],
      ["Marketing campaigns", "Manual only", "Broadcast and segments"],
      ["n8n automations", "Core 4–5 flows", "All flows and custom"],
    ],
  },
  {
    group: "Help",
    rows: [["Support", "Email", "Priority email support and onboarding call"]],
  },
];
