import { createFileRoute } from "@tanstack/react-router";

import { PipelineBoard } from "@/components/site/pipeline-board";
import { Gold, Ribbons, Section, SectionHeading } from "@/components/site/primitives";
import {
  ComingSoon,
  FaqList,
  WaitlistBand,
  WaitlistButton,
  type Faq,
} from "@/components/site/product";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sales-pipeline")({
  head: () =>
    seo(
      "AI-Powered Sales Pipeline, Coming Soon | United Technologies",
      "Find prospects, send personalised outreach emails, follow up, track replies and book meetings from one dashboard. Join the waitlist.",
    ),
  component: SalesPipeline,
});

const FEATURES = [
  {
    title: "One dashboard for the whole process",
    text: "See every lead, every email and every next step in one place, from the first search to the meeting.",
  },
  { title: "Prospect finding", text: "Build a list of businesses that match who you sell to." },
  {
    title: "Personalised outreach emails",
    text: "Each email is written for the person who receives it, not pasted from a template.",
  },
  { title: "Lead nurturing", text: "Stay in touch with people who are interested but not ready." },
  {
    title: "Automatic follow-up sequences",
    text: "If someone does not answer, the next message goes out on its own.",
  },
  { title: "Response tracking", text: "Know who replied, who is waiting and who went quiet." },
  {
    title: "Meeting scheduling",
    text: "Interested leads pick a time and it lands in your calendar.",
  },
];

const STEPS = [
  ["Find prospects", "Describe your ideal customer."],
  ["Send outreach", "Personal emails go out."],
  ["Follow up", "Reminders are sent for you."],
  ["Track replies", "Interested leads stand out."],
  ["Book the meeting", "A time is agreed and saved."],
];

const AUDIENCE = [
  ["Sales teams", "Spend the day talking to leads instead of updating sheets."],
  ["Agencies", "Keep new business moving while you deliver client work."],
  ["Consultants", "Keep enquiries warm without a sales assistant."],
  ["B2B service businesses", "Reach the right companies and keep the conversation going."],
];

const FAQS: Faq[] = [
  {
    question: "When will the Sales Pipeline be ready?",
    answer:
      "It is still being built and we have not set a date. Join the waitlist and we will contact you when it is ready.",
  },
  {
    question: "How much will it cost?",
    answer: "The price has not been announced yet.",
  },
  {
    question: "Does it write the emails for me?",
    answer:
      "Yes. It is being designed to write a personalised outreach email for each prospect, based on who they are and what you offer.",
  },
  {
    question: "What happens when someone does not reply?",
    answer:
      "A follow-up sequence sends the next message automatically, so no lead is forgotten because you had a busy week.",
  },
  {
    question: "Do I need a separate tool to book meetings?",
    answer:
      "No. Meeting scheduling is planned as part of the same dashboard, next to your leads and their replies.",
  },
];

function SalesPipeline() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Ribbons className="-z-10 opacity-25" />
        <div className="shell pt-12 pb-10 md:pt-16">
          <div className="mx-auto max-w-2xl text-center">
            <ComingSoon />
            <h1 className="mt-4 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
              From first prospect to <Gold>booked meeting.</Gold>
            </h1>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground lg:text-lg">
              An AI-powered sales pipeline that finds prospects, writes to them, follows up and
              fills your calendar.
            </p>
            <div className="mt-7">
              <WaitlistButton product="sales-pipeline" />
            </div>
          </div>
          <div className="mt-12">
            <PipelineBoard />
          </div>
        </div>
      </section>

      <Section tone="raised">
        <div className="grid gap-6 md:grid-cols-2 md:gap-12">
          <SectionHeading
            title={
              <>
                Good leads go cold while <Gold>you are busy</Gold>
              </>
            }
          />
          <p className="reveal text-lg leading-relaxed text-muted-foreground">
            Finding leads, writing emails and remembering follow-ups takes hours. When the day gets
            full, the follow-up is the first thing to slip, and interested people get missed.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Everything between hello and the meeting" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <li
              key={feature.title}
              className={cn(
                "reveal lift rounded-xl border p-5",
                i === 0
                  ? "bg-linear-to-br from-secondary/70 to-card sm:col-span-2 sm:p-7"
                  : "bg-card",
              )}
            >
              <h3 className={i === 0 ? "text-xl" : "text-lg leading-snug"}>{feature.title}</h3>
              <p
                className={cn(
                  "mt-1.5 max-w-md text-[0.95rem] leading-relaxed",
                  i !== 0 && "text-muted-foreground",
                )}
              >
                {feature.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="raised">
        <SectionHeading title="How it works" />
        <ol className="mt-8 grid gap-6 md:grid-cols-5 md:gap-4">
          {STEPS.map(([title, text], i) => (
            <li
              key={title}
              className="reveal border-l border-primary pl-4 md:border-t md:border-l-0 md:pt-4 md:pl-0"
            >
              <span className="text-sm font-semibold text-primary">Step {i + 1}</span>
              <h3 className="mt-1 text-lg leading-snug">{title}</h3>
              <p className="mt-1 text-[0.95rem] text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading title="Who it is for" />
        <dl className="mt-6 divide-y border-y">
          {AUDIENCE.map(([who, why]) => (
            <div key={who} className="reveal grid gap-1 py-4 md:grid-cols-2 md:gap-12">
              <dt className="font-semibold">{who}</dt>
              <dd className="text-muted-foreground">{why}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <SectionHeading title="Questions and answers" />
          <FaqList items={FAQS} />
        </div>
      </Section>

      <WaitlistBand
        product="sales-pipeline"
        lead="Stop losing leads to"
        gold="a forgotten follow-up."
        text="Join the waitlist and we'll contact you when the Sales Pipeline is ready."
      />
    </>
  );
}
