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
Home (the combined home and About Juno AI landing page), Juno AI features, Pricing, About Us, Contact.
The logo links to the home page. The header links directly to Juno AI features with no dropdown, followed by Pricing, About Us and Contact.

HOME
The home page combines the former home and About Juno AI content. It introduces Juno AI, shows coded appointment and weekly staff-scheduling previews using sample data, demonstrates the WhatsApp reminder flow, summarizes its features and intended businesses, explains how setup works, and links to pricing and contact.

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

JUNO AI FEATURES PAGE
The direct Juno AI navigation link opens the feature page. It presents online booking, appointment scheduling, customer management, staff scheduling, automated reminders, POS and marketing, with an interactive 3D-style product visual in the hero.

CONTACT PAGE
Form with name, business name, phone, business type, product of interest and message. Support contact is by email only.

PAYMENTS
Juno AI Starter and Pro can be added to the single-plan cart and use Stripe Checkout subscriptions. Checkout attempts and Stripe-verified results are stored in the MySQL `payments` table; a Stripe webhook at `/api/stripe-webhook` records completion even if the customer does not return to the success page. Configure the webhook for `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, and `checkout.session.expired`, and set its signing secret as `STRIPE_WEBHOOK_SECRET`. Also set `STRIPE_SECRET_KEY` and `PUBLIC_APP_URL` as server-side environment variables on the Node host. Never expose or commit a Stripe secret key. Card numbers and security codes remain with Stripe and are never stored by this app. Webhook events update the initial Checkout record; recurring invoice history is not currently recorded.

CONTACT EMAIL
Contact enquiries are stored in the MySQL `contact_enquiries` table and emailed to `SMTP_USER`. Visitors provide their email, which is saved and used as Reply-To. SMTP credentials stay server-side in `.env`.

MYSQL DATABASE
The app uses two tables only: `contact_enquiries` for contact details/messages and `payments` for Stripe checkout/subscription references, amounts, currency and payment status. Card numbers and security codes are never stored. Install MySQL with XAMPP, configure `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_DATABASE`, `MYSQL_USER`, and `MYSQL_PASSWORD` in the ignored `.env`, then run `npm run db:setup` to create the database and tables. For local XAMPP defaults, use `127.0.0.1`, port `3306`, database `juno_business`, and user `root`; set the password that your local MySQL account actually uses.

SELF-HOSTED NODE DEPLOYMENT
Production builds target a Node.js server because Cloudflare Workers cannot connect directly to MySQL over TCP. On your Node host, configure the MySQL, SMTP, Stripe, and webhook variables as server-side environment secrets, install dependencies with `npm ci`, build with `npm run build`, and start with `npm start`. The hosted Node app must be allowed to connect to the live MySQL server; do not expose MySQL publicly without restricting access and enabling TLS. `npm run db:setup` creates missing tables on the configured database and should be run once before serving requests.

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
