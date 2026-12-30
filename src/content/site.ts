import {
  Bot,
  CalendarCheck,
  ChartNoAxesColumn,
  HeartHandshake,
  IndianRupee,
  Star,
  UserPlus,
  Tag,
  type LucideIcon,
} from "lucide-react";

export const BRAND = {
  name: "United Technologies",
  tagline: "Smart software for modern businesses",
  phoneDisplay: "+91 78455 17357",
  phoneHref: "tel:+917845517357",
  email: "info@unitdtechnologies.com",
  emailHref: "mailto:info@unitdtechnologies.com",
  whatsappHref: "https://wa.me/917845517357",
} as const;

export const PRODUCT_LINKS = [
  {
    to: "/whatsapp-automation",
    label: "WhatsApp Automation",
    blurb: "Replies, bookings and reminders on WhatsApp",
    soon: false,
  },
  {
    to: "/juno-ai",
    label: "Juno AI",
    blurb: "Bookings, staff and sales in one app",
    soon: false,
  },
  {
    to: "/sales-pipeline",
    label: "AI-Powered Sales Pipeline",
    blurb: "From first prospect to booked meeting",
    soon: true,
  },
  {
    to: "/seo-audit",
    label: "SEO Audit and Keywords",
    blurb: "Find what holds your website back",
    soon: true,
  },
  {
    to: "/social-engagement",
    label: "Social Media Engagement",
    blurb: "Automatic replies to comments and DMs",
    soon: true,
  },
  {
    to: "/automation-tools",
    label: "Task and Team Workflow",
    blurb: "Plan, assign and track your team's work",
    soon: true,
  },
] as const;

export const INDUSTRIES = [
  "Kirana stores",
  "Salons",
  "Boutiques",
  "Clinics",
  "Tuition centres",
  "Gyms",
  "PG owners",
  "Restaurants",
  "Shops",
  "Real estate agents",
  "Consultants",
  "Service businesses",
];

export type SampleMessage = { from: "customer" | "business"; text: string };

export type Service = {
  id: string;
  icon: LucideIcon;
  short: string;
  title: string;
  summary: string;
  automates: string[];
  audience: string;
  sample: SampleMessage[];
};

export const SERVICES: Service[] = [
  {
    id: "business-assistant",
    icon: Bot,
    short: "Assistant",
    title: "WhatsApp Business Assistant",
    summary: "Answers the questions you type out ten times a day.",
    automates: [
      "Customer FAQs",
      "Business timings and location",
      "Pricing and service details",
      "Automatic replies",
    ],
    audience: "Kirana stores, salons, boutiques",
    sample: [
      { from: "customer", text: "Are you open on Sunday?" },
      { from: "business", text: "Yes, 9 AM to 1 PM on Sundays. Shall I send our location?" },
    ],
  },
  {
    id: "appointments",
    icon: CalendarCheck,
    short: "Appointments",
    title: "Smart Appointment Automation",
    summary: "Fills your calendar and keeps people from forgetting.",
    automates: ["Booking confirmations", "Appointment reminders", "Rescheduling"],
    audience: "Clinics, salons, tuition centres",
    sample: [
      { from: "business", text: "Reminder: your visit is tomorrow at 10:30 AM." },
      { from: "customer", text: "Can we move it to 12?" },
      { from: "business", text: "Done. See you tomorrow at 12:00 PM." },
    ],
  },
  {
    id: "payment-reminder",
    icon: IndianRupee,
    short: "Payments",
    title: "Smart Payment Reminder",
    summary: "Asks for the money politely, and on time, so you don't have to.",
    automates: ["Due date tracking", "Automatic reminders", "Payment status updates"],
    audience: "Tuition centres, gyms, PG owners",
    sample: [
      { from: "business", text: "Hi Arjun, your July fee of ₹1,500 is due on Friday." },
      { from: "customer", text: "Paid just now" },
      { from: "business", text: "Received, thank you. Your fee is marked as paid." },
    ],
  },
  {
    id: "reviews",
    icon: Star,
    short: "Reviews",
    title: "Customer Review Automation",
    summary: "Asks for a review while the good experience is still fresh.",
    automates: ["Review requests sent after a service is completed"],
    audience: "Restaurants, salons, shops",
    sample: [
      {
        from: "business",
        text: "Thank you for dining with us today. Would you leave us a short review?",
      },
      { from: "customer", text: "Sure, send me the link" },
    ],
  },
  {
    id: "offers",
    icon: Tag,
    short: "Offers",
    title: "WhatsApp Offer Automation",
    summary: "Sends the right offer to the right customer, not one blast to everyone.",
    automates: ["Festival offers", "Customer-specific offers", "Repeat customer campaigns"],
    audience: "Shops, boutiques, restaurants",
    sample: [
      { from: "business", text: "Our Diwali collection is in. Your early preview starts today." },
      { from: "customer", text: "Please keep the maroon saree for me" },
    ],
  },
  {
    id: "leads",
    icon: UserPlus,
    short: "Leads",
    title: "Lead Follow-up Automation",
    summary: "Picks up every enquiry and keeps following up until they answer.",
    automates: ["Leads captured from Instagram, website and Facebook", "Automatic follow-ups"],
    audience: "Real estate agents, consultants, service businesses",
    sample: [
      {
        from: "business",
        text: "Hi Meera, you asked about the 2 BHK on our Instagram. Would you like to visit this week?",
      },
      { from: "customer", text: "Yes, Thursday evening works" },
    ],
  },
  {
    id: "retention",
    icon: HeartHandshake,
    short: "Retention",
    title: "Customer Retention Automation",
    summary: "Notices who has gone quiet and gives them a reason to return.",
    automates: ["Last visit tracking", "Inactive customer follow-ups", "Birthday offers"],
    audience: "Salons, gyms, boutiques",
    sample: [
      {
        from: "business",
        text: "Happy birthday, Kavya! There's a little something waiting for you this week.",
      },
      { from: "customer", text: "So sweet! Booking for Saturday" },
    ],
  },
  {
    id: "daily-report",
    icon: ChartNoAxesColumn,
    short: "Daily report",
    title: "Daily Business Report Automation",
    summary: "Sends your day's numbers to your phone when you close up.",
    automates: [
      "Daily sales summary",
      "Expense tracking",
      "Collection reports",
      "Pending payment summaries",
    ],
    audience: "Any owner who wants the day's numbers without opening a notebook",
    sample: [
      {
        from: "business",
        text: "Today's report\nSales ₹12,400\nExpenses ₹3,150\nCollected ₹10,900\nPending ₹1,500",
      },
    ],
  },
];

export const JUNO_FEATURES: { label: string; text: string }[] = [
  {
    label: "Online booking",
    text: "Customers pick a time themselves, day or night.",
  },
  {
    label: "Appointment scheduling",
    text: "One calendar for every chair, room and service.",
  },
  {
    label: "Customer management",
    text: "Visits, preferences and notes in one place.",
  },
  { label: "Staff scheduling", text: "See who is working and who is free." },
  {
    label: "Automated reminders",
    text: "Customers hear from you before their visit.",
  },
  { label: "POS", text: "Bill the customer as soon as the service is done." },
  { label: "Memberships", text: "Sell packages and keep track of what is left." },
  { label: "Marketing", text: "Bring customers back with timely offers." },
];
