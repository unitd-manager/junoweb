import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { ChatSnippet } from "@/components/site/chat";
import {
  CtaBand,
  GetStartedButton,
  Gold,
  IconDisc,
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
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {SERVICES.map(({ id, icon: Icon, short }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex h-28 flex-col justify-between rounded-2xl border bg-card/90 p-4 transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-36"
                  >
                    <Icon className="size-7 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-medium">{short}</span>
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
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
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
      className="reveal flex flex-col overflow-hidden rounded-3xl border bg-background"
    >
      <div className="flex-1 p-6 md:p-8">
        <div className="flex items-center gap-4">
          <IconDisc icon={service.icon} />
          <h3 className="text-2xl leading-tight md:text-[1.75rem]">{service.title}</h3>
        </div>
        <p className="mt-5 text-lg leading-relaxed">{service.summary}</p>
        <h4 className="mt-6 text-sm font-semibold text-primary">What it automates</h4>
        <ul className="mt-3 grid gap-x-5 gap-y-2.5 text-muted-foreground sm:grid-cols-2">
          {service.automates.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <h4 className="mt-6 text-sm font-semibold text-primary">Who it is for</h4>
        <p className="mt-2 text-muted-foreground">{service.audience}</p>
      </div>
      <figure
        className="border-t bg-linear-to-br from-secondary/25 to-transparent p-5 md:px-8 md:py-6"
        aria-label="Sample chat"
      >
        <ChatSnippet messages={service.sample} />
      </figure>
    </article>
  );
}
