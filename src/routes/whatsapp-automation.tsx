import { createFileRoute } from "@tanstack/react-router";

import { ChatSnippet } from "@/components/site/chat";
import {
  Bullets,
  CtaBand,
  GetStartedButton,
  Gold,
  PageHero,
  Section,
  SectionHeading,
  WhatsAppButton,
} from "@/components/site/primitives";
import { SERVICES, type Service } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/whatsapp-automation")({
  head: () =>
    seo(
      "WhatsApp Automation for Small Businesses | United Technologies",
      "Automate WhatsApp replies, appointments, payment reminders, reviews, offers, lead follow-ups and daily reports for your shop, salon, clinic or gym.",
    ),
  component: WhatsAppAutomation,
});

function WhatsAppAutomation() {
  return (
    <>
      <PageHero
        title={
          <>
            Your WhatsApp, <Gold>working while you work.</Gold>
          </>
        }
        text="Eight automations for the messages you send every day. Start with the one you need most and add others when you're ready."
        actions={
          <>
            <GetStartedButton />
            <WhatsAppButton />
          </>
        }
        visual={
          <nav aria-label="WhatsApp automations">
            <ul className="grid grid-cols-2 gap-x-6 rounded-2xl border bg-card/80 px-5 py-3 sm:px-7">
              {SERVICES.map(({ id, short }) => (
                <li key={id} className="border-b nth-last-[-n+2]:border-b-0">
                  <a
                    href={`#${id}`}
                    className="block py-4 font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      <Section tone="raised">
        <SectionHeading
          title={
            <>
              Pick the job you want <Gold>off your hands</Gold>
            </>
          }
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Section>
      <CtaBand
        title={
          <>
            Not sure <Gold>where to start?</Gold>
          </>
        }
        text="Tell us which messages take up most of your day and we'll suggest the first one to automate."
      />
    </>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      id={service.id}
      className="reveal lift flex flex-col overflow-hidden rounded-2xl border bg-background"
    >
      <div className="flex-1 p-6">
        <div className="flex items-center gap-3">
          <service.icon
            className="size-5 shrink-0 text-primary"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <h3 className="text-xl leading-tight">{service.title}</h3>
        </div>
        <p className="mt-3 leading-relaxed">{service.summary}</p>
        <h4 className="mt-5 text-sm font-semibold text-primary">What it automates</h4>
        <Bullets
          items={service.automates}
          className="mt-2 text-[0.95rem] text-muted-foreground sm:columns-2"
        />
        <h4 className="mt-5 text-sm font-semibold text-primary">Who it is for</h4>
        <p className="mt-1.5 text-[0.95rem] text-muted-foreground">{service.audience}</p>
      </div>
      <figure
        className="border-t bg-linear-to-br from-secondary/25 to-transparent p-5 md:px-6"
        aria-label="Sample chat"
      >
        <ChatSnippet messages={service.sample} />
      </figure>
    </article>
  );
}
