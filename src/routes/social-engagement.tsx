import { createFileRoute } from "@tanstack/react-router";

import { Gold, Ribbons, Section, SectionHeading } from "@/components/site/primitives";
import {
  ComingSoon,
  FaqList,
  WaitlistBand,
  WaitlistButton,
  type Faq,
} from "@/components/site/product";
import { SocialDemo } from "@/components/site/social-demo";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/social-engagement")({
  head: () =>
    seo(
      "Automatic Comment and DM Replies, Coming Soon | United Technologies",
      "Reply to comments and DMs automatically. Send links when someone comments a keyword and let AI answer questions. Join the waitlist.",
    ),
  component: SocialEngagement,
});

const FEATURES = [
  {
    title: "Keyword comment triggers",
    text: "Choose a word such as LINK or PRICE. When someone comments it, the reply begins.",
  },
  {
    title: "Automatic DM with links",
    text: "The link goes straight to the person who asked, while they are still looking at your post.",
  },
  {
    title: "AI chatbot replies",
    text: "The conversation continues in the DM, in a natural tone, at any hour.",
  },
  {
    title: "Answers to common queries",
    text: "Sizes, timings, location and availability are answered from the details you provide.",
  },
  {
    title: "Products and services explained",
    text: "New followers can ask what you offer and get a proper explanation.",
  },
  {
    title: "Guidance without manual work",
    text: "People are led to the next step, such as a booking or an order, without you typing.",
  },
];

const STEPS = [
  ["Set a keyword", "Pick the word people should comment."],
  ["User comments", "Someone comments it on your post."],
  ["DM is sent", "They receive your link by direct message."],
  ["AI continues the chat", "Their questions get answers."],
];

const FAQS: Faq[] = [
  {
    question: "Can I choose my own keyword?",
    answer: "Yes. You set the word that triggers the message, such as LINK, PRICE or MENU.",
  },
  {
    question: "What does the AI know about my business?",
    answer:
      "Only the details you provide, such as your products, services, timings and location. It uses those to answer questions.",
  },
  {
    question: "Can I still reply to people myself?",
    answer: "Yes. You can read your messages and reply in person whenever you want to.",
  },
  {
    question: "Which social media apps will it work with?",
    answer:
      "The list is not final. Tell us which ones you use when you join the waitlist, so we know what matters to you.",
  },
  {
    question: "When will it be ready, and what will it cost?",
    answer:
      "It is still being built, and neither the date nor the price has been announced. We will contact everyone on the waitlist when it is ready.",
  },
];

function SocialEngagement() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <Ribbons className="-z-10 -scale-x-100 opacity-25" />
        <div className="shell grid items-center gap-10 pt-12 pb-14 md:pt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="lg:order-2">
            <ComingSoon />
            <h1 className="mt-4 text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
              Reply to every comment and DM <Gold>automatically.</Gold>
            </h1>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground lg:text-lg">
              Someone comments “LINK”. The link reaches their DMs, and AI answers what they ask
              next.
            </p>
            <div className="mt-7">
              <WaitlistButton product="social-engagement" />
            </div>
          </div>
          <SocialDemo />
        </div>
      </section>

      <Section tone="raised">
        <p className="reveal mx-auto max-w-3xl text-center font-display text-2xl leading-snug md:text-3xl">
          Comments and messages pile up. <Gold>Slow replies lose customers</Gold> who were ready to
          buy.
        </p>
      </Section>

      <Section>
        <SectionHeading title="From a comment to a conversation" />
        <dl className="mt-6 grid border-t md:grid-cols-2 md:gap-x-12">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="reveal lit border-b px-1 py-6 md:px-4">
              <dt className="font-display text-lg">{feature.title}</dt>
              <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {feature.text}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="raised">
        <SectionHeading title="How it works" />
        <ol className="mt-8 grid gap-3 md:grid-cols-4 md:gap-4">
          {STEPS.map(([title, text], i) => (
            <li
              key={title}
              className={cn(
                "reveal lift max-w-[85%] rounded-2xl p-5 md:max-w-none",
                i % 2 === 0
                  ? "rounded-tl-sm border bg-raised"
                  : "ml-auto rounded-tr-sm border border-lilac/40 bg-secondary md:mt-8 md:ml-0",
              )}
            >
              <h3 className="text-lg leading-snug">
                {i + 1}. {title}
              </h3>
              <p className="mt-1 text-[0.95rem]">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="reveal">
            <h2 className="text-2xl leading-tight md:text-3xl">Who it is for</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Creators, boutiques, salons, shops and service businesses whose customers talk to them
              on social media.
            </p>
          </div>
          <div>
            <h2 className="reveal text-2xl leading-tight md:text-3xl">Common questions</h2>
            <FaqList items={FAQS} className="mt-5" />
          </div>
        </div>
      </Section>

      <WaitlistBand
        product="social-engagement"
        lead="Your next customer may be"
        gold="in your comments."
        text="Join the waitlist and we'll contact you when Social Media Engagement is ready."
      />
    </>
  );
}
