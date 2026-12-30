import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  GetStartedButton,
  Gold,
  PageHero,
  Section,
  SectionHeading,
  SupportEmailButton,
} from "@/components/site/primitives";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About United Technologies | IT Team Founded in 2002",
      "United Technologies is a team of IT enthusiasts founded in 2002, with teams in Singapore and Hong Kong and a presence across Asia and the Middle East.",
    ),
  component: About,
});

// Figures and history come from the company's own About page.
const FIGURES = [
  ["40+", "Happy clients"],
  ["180+", "Finished projects"],
  ["100+", "Skilled experts"],
  ["7", "Exclusive products"],
];

const STORY = [
  {
    title: "Our beginning",
    text: "Our journey began with a pilot project from Hong Kong, handling simple websites and online applications. For over two decades we have served as the offshore service provider for Pilot Simple Software, Hong Kong.",
  },
  {
    title: "E-learning partnership",
    text: "We take immense pride in being the co-partner of Edukite, an innovative e-learning tool that has made its mark in Australian schools. Our role covers design, development and back-end support.",
  },
  {
    title: "Global growth",
    text: "We believe that simplicity should never equate to dullness, and we craft intuitive designs that are accessible to everyone. From a team of management and technology experts in Singapore, we have expanded through representation, outsourcing and strategic partnerships.",
  },
  {
    title: "Regional presence",
    text: "Our teams in Singapore and Hong Kong cater to the Far East Asia and Greater China regions. Our presence in Dubai, Egypt and Saudi Arabia focuses on the Middle East and North Africa.",
  },
];

const DRIVES = [
  {
    title: "Our mission",
    text: "To flourish worldwide by implementing solutions that enhance productivity, improve efficiency and minimise manual work, enabling businesses to thrive in an ever-evolving landscape.",
  },
  {
    title: "Our vision",
    text: "To develop a range of online products tailored for growing industries, aimed at reducing workload, delivering efficient results and maximising revenue margins.",
  },
  {
    title: "Industry focus",
    text: "We have dedicated ourselves to building online products for the education, medical and service industries, and we serve a diverse clientele from many others.",
  },
  {
    title: "Strategic alliances",
    text: "We have ventured into various global regions by pursuing new business opportunities and forming alliances with valuable partners, fostering a win-win model.",
  },
];

const PRODUCTS = [
  ["Inventory and trading", "Live stock updates tied to sales for trading companies."],
  ["CRM suite", "Smart alerts for overdue payments, built for auditors and bookkeepers."],
  ["Project management", "Dashboards, collaboration and budget tracking for remote teams."],
  ["Payroll", "Auto-generated documents and employee management."],
];

const SERVICES = [
  ["Mobile app development", "Android, iOS and hybrid apps."],
  ["Web and e-commerce development", "Shopify, WordPress, Magento and custom platforms."],
  ["Digital marketing", "SEO, SEM, PPC and content marketing."],
  ["Cloud hosting", "Cloud servers, VPS, dedicated hosting and Google Workspace."],
];

function About() {
  return (
    <>
      <PageHero
        title={
          <>
            Build your business together with <Gold>United Technologies.</Gold>
          </>
        }
        text="We are a passionate team of IT enthusiasts, founded in 2002. What began as a pilot project from Hong Kong is now a presence across Asia and the Middle East."
        actions={
          <>
            <GetStartedButton label="Work with us" />
            <SupportEmailButton />
          </>
        }
        visual={
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border bg-card/80">
            {FIGURES.map(([value, label], i) => (
              <div
                key={label}
                className={cn(
                  "lit flex flex-col-reverse justify-end p-5 sm:p-7",
                  i % 2 === 0 && "border-r",
                  i < 2 && "border-b",
                )}
              >
                <dt className="text-[0.95rem] text-muted-foreground">{label}</dt>
                <dd className="text-3xl font-semibold text-primary lg:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section tone="raised">
        <SectionHeading
          title={
            <>
              A passionate team, two decades of <Gold>global growth</Gold>
            </>
          }
        />
        <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {STORY.map((chapter) => (
            <li key={chapter.title} className="reveal border-l border-primary pl-5">
              <h3 className="text-lg">{chapter.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{chapter.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading
          title={
            <>
              What drives us <Gold>forward</Gold>
            </>
          }
        />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {DRIVES.map((item) => (
            <li key={item.title} className="reveal lift rounded-xl border bg-card p-6">
              <h3 className="text-lg">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="raised">
        <SectionHeading
          title={
            <>
              Beyond <Gold>Juno AI</Gold>
            </>
          }
          text="We also build products for manufacturers, traders, schools, construction firms and service businesses, and deliver mobile, web, marketing and cloud services."
        />
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
          <Offer title="Business products" items={PRODUCTS} />
          <Offer title="Services" items={SERVICES} />
        </div>
      </Section>

      <CtaBand
        title={
          <>
            Ready to build <Gold>your business?</Gold>
          </>
        }
        text="Get in touch with us today to explore what we can do together."
      />
    </>
  );
}

function Offer({ title, items }: { title: string; items: string[][] }) {
  return (
    <div className="reveal">
      <h3 className="text-xl">{title}</h3>
      <dl className="mt-3 divide-y border-y">
        {items.map(([name, text]) => (
          <div key={name} className="py-4">
            <dt className="font-semibold">{name}</dt>
            <dd className="mt-0.5 text-[0.95rem] text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
