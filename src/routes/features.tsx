import { createFileRoute, Link } from "@tanstack/react-router";

import { JunoHeroVisual } from "@/components/site/juno-hero-visual";
import { FeatureScreen } from "@/components/site/juno-screens";
import { CtaBand, GetStartedButton, Gold } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { FEATURES } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/features")({
  head: () =>
    seo(
      "Juno AI Features: Booking, Staff, Clients and POS | United Technologies",
      "Online booking and calendar, appointments, staff scheduling, inquiries, client contacts, orders and POS, and marketing campaigns in Juno AI.",
    ),
  component: Features,
});

function Features() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b">
        <div className="glow -top-60 right-[-5%] -z-10 size-[40rem]" />
        <div className="shell grid items-center gap-8 py-10 md:grid-cols-[1.05fr_0.95fr] md:gap-4 md:py-14">
          <div className="relative z-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Juno AI
            </p>
            <h1 className="max-w-2xl text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
              Everything the front desk does, <Gold>in one place.</Gold>
            </h1>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground lg:text-lg">
              Explore the tools that help manage bookings, appointments, staff, customers and sales
              throughout the day.
            </p>
            <nav aria-label="Features on this page" className="mt-7">
              <ul className="flex flex-wrap gap-2">
                {FEATURES.map((feature) => (
                  <li key={feature.id}>
                    <a
                      href={`#${feature.id}`}
                      className="inline-flex min-h-11 items-center rounded-lg border bg-card px-4 text-sm font-medium transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {feature.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <JunoHeroVisual variant="features" />
        </div>
      </section>
      <div className="shell divide-y">
        {FEATURES.map((feature) => (
          <section
            key={feature.id}
            id={feature.id}
            className="grid items-center gap-8 py-12 md:grid-cols-2 md:py-16 lg:gap-20"
          >
            <div>
              <h2 className="text-2xl md:text-3xl">{feature.title}</h2>
              <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{feature.text}</p>
              <dl className="mt-6 max-w-lg space-y-2 border-t pt-4 text-[0.95rem]">
                {[
                  ["Starter", feature.starter],
                  ["Pro", feature.pro],
                ].map(([plan, value]) => (
                  <div key={plan} className="grid grid-cols-[4.5rem_1fr]">
                    <dt className="font-semibold text-primary">{plan}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="reveal min-w-0">
              <FeatureScreen id={feature.id} />
            </div>
          </section>
        ))}
      </div>
      <CtaBand
        title="Find the plan that fits"
        text="Compare Starter and Pro line by line, or tell us about your business and we'll suggest one."
      >
        <Button asChild size="lg">
          <Link to="/pricing">Compare plans</Link>
        </Button>
        <GetStartedButton label="Ask us" variant="outline" />
      </CtaBand>
    </>
  );
}
