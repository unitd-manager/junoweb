import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import type { ReactNode } from "react";

import { BookingChat, ChatSnippet } from "@/components/site/chat";
import {
  CtaBand,
  GetStartedButton,
  Gold,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { INDUSTRIES } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "United Technologies | WhatsApp and Business Automation in India",
      "Put your daily business work on autopilot with WhatsApp automation, business automation tools and Juno AI, made for small and growing businesses in India.",
    ),
  component: Home,
});

const STEPS = [
  {
    title: "Tell us your process",
    text: "Show us how you take bookings, collect payments or answer customers today.",
  },
  {
    title: "We set it up",
    text: "We build the automation around the way you already work, and test it with you.",
  },
  {
    title: "It runs automatically",
    text: "Replies, reminders and reports go out on their own while you run the business.",
  },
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
        text="WhatsApp automation, business automation tools and Juno AI take care of the replies, bookings and follow-ups that fill your day."
        actions={
          <>
            <GetStartedButton />
            <Button asChild size="lg" variant="outline">
              <Link to="/" hash="products">
                Explore Products
              </Link>
            </Button>
          </>
        }
        visual={<BookingChat />}
      />

      <Section id="products" tone="raised">
        <SectionHeading
          title={
            <>
              Three products, <Gold>one less thing</Gold> to worry about
            </>
          }
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <ProductCard
            to="/whatsapp-automation"
            title="WhatsApp Automation"
            text="Answer customers, confirm bookings and collect payments on the app they already use."
            visual={
              <ChatSnippet
                messages={[
                  { from: "customer", text: "What are your timings?" },
                  { from: "business", text: "We're open 10 AM to 8 PM, Monday to Saturday." },
                ]}
              />
            }
          />
          <ProductCard
            to="/automation-tools"
            title="Automation Tools"
            badge
            text="Find customers, improve your website, reply on social media and keep your team on track."
            visual={
              <ul className="space-y-2 text-sm">
                {["Outreach emails sent", "Website audit finished", "Comment replies on"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3 rounded-xl bg-raised p-3">
                      <Check className="size-4 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            }
          />
          <ProductCard
            to="/juno-ai"
            title="Juno AI"
            text="Bookings, schedules, customers and sales in one app, for ₹499 per month."
            visual={
              <div className="rounded-2xl bg-raised p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <CalendarCheck className="size-4 text-primary" aria-hidden="true" />
                  Wednesday
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
                  {["10:00", "11:30", "1:00", "2:30", "4:00", "5:30"].map((slot, i) => (
                    <span
                      key={slot}
                      className={
                        i === 1 || i === 4
                          ? "rounded-lg bg-primary py-2 font-semibold text-primary-foreground"
                          : "rounded-lg bg-background/60 py-2"
                      }
                    >
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
            }
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <SectionHeading
            className="lg:sticky lg:top-28 lg:self-start"
            title={
              <>
                Made for the businesses on <Gold>your street</Gold>
              </>
            }
            text="If your customers message, book, pay or come back, there is something here we can automate for you."
          />
          <ul className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-3">
            {INDUSTRIES.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex min-h-36 flex-col justify-between gap-6 bg-background p-5 transition-colors hover:bg-card"
              >
                <Icon className="size-8 text-primary" strokeWidth={1.4} aria-hidden="true" />
                <span className="text-lg leading-tight">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          className="mx-auto text-center"
          title={
            <>
              You explain it <Gold>once</Gold>
            </>
          }
        />
        <div className="relative mt-14">
          <svg
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="absolute top-0 hidden h-20 w-full overflow-visible md:block"
          >
            <path
              d="M200 40C330 0 470 80 600 40S870 80 1000 40"
              className="stroke-lilac"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="reveal text-center">
                <span className="mx-auto grid size-20 place-items-center rounded-full border border-primary bg-card font-display text-3xl text-primary">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <CtaBand
        title={
          <>
            What would you like to <Gold>stop doing by hand?</Gold>
          </>
        }
        text="Tell us about one task that eats into your day. We'll show you how it can run without you."
      />
    </>
  );
}

function ProductCard({
  to,
  title,
  text,
  badge,
  visual,
}: {
  to: "/whatsapp-automation" | "/automation-tools" | "/juno-ai";
  title: string;
  text: string;
  badge?: boolean;
  visual: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="reveal group flex flex-col rounded-3xl border bg-background p-6 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:p-7"
    >
      <div className="flex min-h-44 flex-col justify-center" aria-hidden="true">
        {visual}
      </div>
      <h3 className="mt-6 flex flex-wrap items-center gap-3 text-3xl">{title}</h3>
      {badge && <p className="mt-2 text-sm font-semibold text-primary">Coming soon</p>}
      <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-primary">
        See {title}
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
