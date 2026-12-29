import { createFileRoute, Link } from "@tanstack/react-router";

import { JunoPhone } from "@/components/site/juno-phone";
import {
  Bullets,
  CtaBand,
  GoldRing,
  Gold,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { JUNO_FEATURES } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/juno-ai")({
  head: () =>
    seo(
      "Juno AI Booking App for Salons and Clinics | ₹499 per month",
      "Juno AI keeps bookings, schedules, customers and sales in one app for salons, clinics and studios. ₹499 per month, no hidden charges.",
    ),
  component: JunoAi,
});

function JunoButton() {
  return (
    <Button asChild size="lg">
      <Link to="/contact" search={{ product: "juno-ai" }}>
        Get Juno AI
      </Link>
    </Button>
  );
}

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
            <JunoButton />
            <Button asChild size="lg" variant="outline">
              <a href="#pricing">See the price</a>
            </Button>
          </>
        }
        visual={<JunoPhone />}
      />
      <Section tone="raised">
        <SectionHeading
          title={
            <>
              Everything at the front desk, <Gold>in your pocket</Gold>
            </>
          }
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {JUNO_FEATURES.map((feature) => (
            <li key={feature.label} className="reveal lit rounded-xl border bg-background p-5">
              <h3 className="text-lg">{feature.label}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {feature.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="pricing">
        <div className="reveal relative isolate mx-auto max-w-4xl overflow-hidden rounded-2xl border border-primary/60 bg-card">
          <div className="glow -top-40 -left-32 -z-10 size-[34rem]" />
          <GoldRing className="-top-28 -right-20 -z-10 hidden size-56 md:block" />
          <div className="grid items-center gap-10 p-6 md:grid-cols-2 md:p-10">
            <div>
              <h2 className="text-2xl md:text-3xl">One plan, one price</h2>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                <span className="text-5xl font-semibold tracking-tight text-primary">₹499</span>
                <span>per month</span>
              </p>
              <p className="mt-2">No hidden charges.</p>
              <div className="mt-6">
                <JunoButton />
              </div>
            </div>
            <Bullets
              items={JUNO_FEATURES.map((feature) => feature.label)}
              className="sm:columns-2 md:columns-1 lg:columns-2"
            />
          </div>
        </div>
      </Section>
      <CtaBand
        title={
          <>
            Let Juno <Gold>pick up the bookings.</Gold>
          </>
        }
        text="Tell us about your salon, clinic or studio and we'll help you get set up."
      />
    </>
  );
}
