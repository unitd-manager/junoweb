# Juno Wa Business Flow

Build a modern, fully responsive marketing website for "Unit D Technologies" (tagline: Smart software for modern businesses). We sell automation tools and software to small and growing businesses in India. Use https://www.wati.io/ as a reference for layout and flow only: a bold hero, product visuals that look like real chat and app screens, clear feature sections, integrations-style grids and strong call-to-action bands. Do not copy its text, logos, images, statistics or reviews.

COLOUR THEME (dark, premium)
Background: near black #17151A
Cards and alternate sections: charcoal #2C2830
Secondary: dusty purple #6B587C, for gradients, glows, borders and highlights
Accent: gold #F3BF4C, for buttons, key headline words and icons. Gold buttons use dark text.
Body text: off-white #F5F2F7. Muted text: #BDB5C6.
Do not use dusty purple for small text on dark backgrounds.
Use soft purple glows, flowing curved shapes and gold circle details. Headings in an elegant display font, body in a clean sans-serif.

PAGES
Home, WhatsApp Automation, Automation Tools, Juno AI, Contact.
Sticky header with logo, menu and a gold "Get Started" button. A Products dropdown lists the three product pages.

HOME
1. Hero: "Put your daily business work on autopilot." Short subtext about WhatsApp automation, business automation tools and Juno AI. Buttons: "Get Started" and "Explore Products". On the right, an animated WhatsApp-style chat showing a customer booking an appointment and getting an instant confirmation and reminder.
2. Three product cards: WhatsApp Automation, Automation Tools, Juno AI.
3. Industries: kirana stores, salons, boutiques, clinics, tuition centres, gyms, PG owners, restaurants, shops, real estate agents, consultants, service businesses.
4. How it works: Tell us your process, We set it up, It runs automatically.
5. Call-to-action band and footer.

WHATSAPP AUTOMATION PAGE
One card per service, each with an icon, what it automates and who it is for.
1. WhatsApp Business Assistant: customer FAQs, business timings and location, pricing and service details, automatic replies. For kirana stores, salons, boutiques.
2. Smart Appointment Automation: booking confirmations, reminders, rescheduling. For clinics, salons, tuition centres.
3. Smart Payment Reminder: due date tracking, automatic reminders, payment status updates. For tuition centres, gyms, PG owners.
4. Customer Review Automation: review requests sent after a service is completed. For restaurants, salons, shops.
5. WhatsApp Offer Automation: festival offers, customer-specific offers, repeat customer campaigns. For shops, boutiques, restaurants.
6. Lead Follow-up Automation: capture leads from Instagram, website and Facebook, then follow up automatically. For real estate agents, consultants, service businesses.
7. Customer Retention Automation: last visit tracking, inactive customer follow-ups, birthday offers. For salons, gyms, boutiques.
8. Daily Business Report Automation: daily sales summary, expense tracking, collection reports, pending payment summaries.

AUTOMATION TOOLS PAGE
Four alternating image-and-text sections with a "Coming Soon" badge and a "Join the waitlist" button.
1. AI-Powered Sales Pipeline: find prospects, send personalised outreach emails, nurture leads, follow up, track responses and book meetings in one platform.
2. SEO Audit and Keyword Optimization: audit websites, find on-page issues, recommend keywords and suggest improvements.
3. Social Media Engagement: AI replies to comments and DMs. Example: a user comments "LINK" and gets the link by DM. Chatbots answer questions and explain products and services.
4. Task and Team Workflow: turn work requirements into tasks, estimate time, assign and schedule by availability and workload, track notifications, acknowledgements and progress, collect daily updates and send reports to the manager.

JUNO AI PAGE
Headline: "Meet Juno AI, your smart booking assistant." Bookings, schedules, customers and sales in one app for salons, clinics, studios and more.
Features: online booking, appointment scheduling, customer management, staff scheduling, automated reminders, POS, memberships, marketing.
Pricing card: ₹499 per month, no hidden charges.
Phone mockup matching the attached poster's layout, recoloured to this theme.

CONTACT PAGE
Form with name, business name, phone, business type, product of interest and message. Support contact is by email only.

PAYMENTS
Juno AI Starter and Pro can be added to the single-plan cart and use Stripe Checkout subscriptions. A successful payment is verified by Stripe before the matching cart item is removed. Set the server-only `STRIPE_SECRET_KEY` in Lovable Secrets for deployments. Set `PUBLIC_APP_URL` to the canonical HTTPS site URL for Stripe return links. For local development, the checkout URL uses the current localhost origin; provide `STRIPE_SECRET_KEY` in the local server environment. Never expose or commit a Stripe secret key.

RULES
Mobile first. Smooth, subtle scroll animations. Accessible contrast. Reusable components. SEO titles and descriptions on each page. Do not invent customer numbers, testimonials, partner badges or certifications.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://juno-wa-business-flow.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9b9e932a-464b-5ecb-bb65-c77f23c505da).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
