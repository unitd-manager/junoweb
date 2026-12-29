import { createFileRoute, Link } from "@tanstack/react-router";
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
import { INDUSTRIES, PRODUCT_LINKS } from "@/content/site";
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
              Software for the work you <Gold>repeat every day</Gold>
            </>
          }
          text="Two products are ready to set up. Four more are on the way, each with its own waitlist."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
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
            to="/juno-ai"
            title="Juno AI"
            text="Bookings, schedules, customers and sales in one app, for ₹499 per month."
            visual={
              <div className="rounded-xl bg-raised p-4">
                <p className="text-sm font-semibold">Wednesday</p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
                  {["10:00", "11:30", "1:00", "2:30", "4:00", "5:30"].map((slot, i) => (
                    <span
                      key={slot}
                      className={
                        i === 1 || i === 4
                          ? "rounded-md bg-primary py-1.5 font-semibold text-primary-foreground"
                          : "rounded-md bg-background/60 py-1.5"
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
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_LINKS.filter((product) => product.soon).map((product) => (
            <li key={product.to} className="reveal">
              <Link
                to={product.to}
                className="lit flex h-full flex-col rounded-xl border bg-background p-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <h3 className="text-lg leading-snug">{product.label}</h3>
                <p className="mt-1.5 mb-5 text-[0.95rem] text-muted-foreground">{product.blurb}</p>
                <span className="mt-auto text-sm font-semibold text-primary">Coming soon</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          title={
            <>
              Made for the businesses on <Gold>your street</Gold>
            </>
          }
          text="If your customers message, book, pay or come back, there is something here we can automate for you."
        />
        <ul className="reveal mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <li key={industry} className="lift rounded-lg border bg-card px-4 py-3.5">
              {industry}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="raised">
        <SectionHeading
          title={
            <>
              You explain it <Gold>once</Gold>
            </>
          }
        />
        <div className="relative mt-8">
          <div
            className="absolute inset-x-0 top-6 hidden h-px bg-lilac/50 md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="reveal">
                <span className="grid size-12 place-items-center rounded-full border border-primary bg-card font-display text-lg text-primary">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg">{step.title}</h3>
                <p className="mt-1.5 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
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
  visual,
}: {
  to: "/whatsapp-automation" | "/juno-ai";
  title: string;
  text: string;
  visual: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="reveal lift flex flex-col rounded-2xl border bg-background p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <div className="flex min-h-36 flex-col justify-center" aria-hidden="true">
        {visual}
      </div>
      <h3 className="mt-5 text-xl">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
      <span className="mt-auto pt-5 text-sm font-semibold text-primary">See {title}</span>
    </Link>
  );
}
