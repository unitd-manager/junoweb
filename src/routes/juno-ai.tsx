import { createFileRoute, Link } from "@tanstack/react-router";

import { ReminderChat } from "@/components/site/chat";
import { JunoPhone } from "@/components/site/juno-phone";
import {
  CtaBand,
  GetStartedButton,
  Gold,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/juno-ai")({
  head: () =>
    seo(
      "About Juno AI, the Smart Booking Assistant | United Technologies",
      "Juno AI brings bookings, staff schedules, clients and sales together for salons, clinics, studios, tuition centres and gyms in India.",
    ),
  component: JunoAi,
});

const AUDIENCE = [
  ["Salons and studios", "Fill every chair and keep each stylist's day in order."],
  ["Clinics", "Keep the appointment book tidy and remind patients before each visit."],
  ["Tuition centres", "Organise sessions, tutors and student contacts in one place."],
  ["Gyms", "Look after memberships, trainers and bookings together."],
];

function JunoAi() {
  return (
    <>
      <PageHero
        title={
          <>
            Meet <Gold>Juno AI,</Gold> your smart booking assistant.
          </>
        }
        text="Bookings, schedules, customers and sales in one app for salons, clinics, studios and more."
        actions={
          <>
            <GetStartedButton label="Get Juno AI" />
            <Button asChild size="lg" variant="outline">
              <Link to="/pricing">See pricing</Link>
            </Button>
          </>
        }
        visual={<JunoPhone />}
      />
      <Section tone="raised">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              title="One booking, and the messages are handled"
              text="Juno AI confirms the visit on WhatsApp, reminds the customer 24 hours and 2 hours before, and asks for a Google review afterwards. Your team doesn't have to type any of it."
            />
            <Button asChild variant="outline" className="mt-6">
              <Link to="/features">See all features</Link>
            </Button>
          </div>
          <ReminderChat />
        </div>
      </Section>
      <Section>
        <SectionHeading title="For businesses that run on appointments" />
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
      <CtaBand
        title="Let Juno AI look after the bookings"
        text="Tell us about your business and we'll help you choose a plan and get set up."
      />
    </>
  );
}
