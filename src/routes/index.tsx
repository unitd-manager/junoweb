import { createFileRoute, Link } from "@tanstack/react-router";

import { ReminderChat } from "@/components/site/chat";
import { DashboardHeroVisual, WeeklySchedulePreview } from "@/components/site/product-screens";
import {
  CtaBand,
  GetStartedButton,
  Gold,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { FEATURES } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Juno AI Booking Software | United Technologies",
      "Juno AI by United Technologies keeps bookings, staff, clients and billing in one place for salons, clinics, tuition centres and gyms. From ₹499 per month.",
    ),
  component: Home,
});

const STEPS = [
  {
    title: "Tell us your process",
    text: "Show us your services, your team and how you take bookings today.",
  },
  {
    title: "We set it up",
    text: "We set Juno AI up around the way you already work, and test it with you.",
  },
  {
    title: "It runs automatically",
    text: "Bookings, confirmations and reminders take care of themselves while you work.",
  },
];

const AUDIENCE = [
  ["Salons and studios", "Fill every chair and keep each stylist's day in order."],
  ["Clinics", "Keep the appointment book tidy and remind patients before each visit."],
  ["Tuition centres", "Organise sessions, tutors and student contacts in one place."],
  ["Gyms", "Look after memberships, trainers and bookings together."],
];

function Home() {
  return (
    <>
      <PageHero
        title={
          <>
            Put your daily business work on <Gold>autopilot.</Gold>
          </>
        }
        text="Juno AI keeps your bookings, staff, clients and billing in one place, and reminds customers for you. From ₹499 per month."
        actions={
          <>
            <GetStartedButton />
            <Button asChild size="lg" variant="outline">
              <Link to="/features">Explore Juno AI</Link>
            </Button>
          </>
        }
        visual={<DashboardHeroVisual />}
      />

      <Section tone="raised">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <SectionHeading
              title="One system for the whole front desk"
              text="Made for salons, clinics, studios, tuition centres and gyms that run on appointments."
            />
            <Button asChild variant="outline" className="mt-6">
              <Link to="/features">See all features</Link>
            </Button>
          </div>
          <ul className="divide-y border-y">
            {FEATURES.map((feature) => (
              <li key={feature.id}>
                <Link
                  to="/features"
                  hash={feature.id}
                  className="group grid gap-x-6 gap-y-1 py-4 focus-visible:outline-2 focus-visible:outline-ring sm:grid-cols-[1fr_1.3fr]"
                >
                  <span className="font-semibold transition-colors group-hover:text-primary">
                    {feature.title}
                  </span>
                  <span className="text-[0.95rem] text-muted-foreground">{feature.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="raised">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              title="A working week everyone can see"
              text="Set weekly hours for your staff, see availability at a glance, and keep appointment assignments organized."
            />
            <Button asChild variant="outline" className="mt-6">
              <Link to="/features#staff">Explore staff scheduling</Link>
            </Button>
          </div>
          <WeeklySchedulePreview />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="Meet Juno AI, your smart booking assistant"
              text="Juno AI brings bookings, schedules, customers and sales together in one app. It confirms appointments, sends reminders and asks for reviews, so your team can focus on customers."
            />
            <Button asChild variant="outline" className="mt-6">
              <Link to="/features">Explore Juno AI</Link>
            </Button>
          </div>
          <ReminderChat />
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          title="Made for businesses that run on appointments"
          text="One clear view for the teams and customers you look after every day."
        />
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {AUDIENCE.map(([name, text]) => (
            <div key={name} className="reveal lit rounded-xl border bg-card p-6">
              <dt className="text-lg font-semibold">{name}</dt>
              <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeading title="How it works" />
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="reveal border-t border-primary/70 pt-5">
              <h3 className="text-lg">
                <span className="mr-2 text-primary">{i + 1}.</span>
                {step.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="raised">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <SectionHeading
            title="Straightforward plans for your business"
            text="Compare Starter and Pro pricing, features, and answers to common questions."
          />
          <Button asChild size="lg" className="shrink-0">
            <Link to="/pricing">View pricing and compare plans</Link>
          </Button>
        </div>
      </Section>

      <CtaBand
        title="See Juno AI with your own services"
        text="Tell us about your business and we'll show you how your day would look."
      />
    </>
  );
}
