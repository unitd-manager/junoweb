import { createFileRoute } from "@tanstack/react-router";

import { Gold, PageHero, Section, SectionHeading } from "@/components/site/primitives";
import {
  ComingSoon,
  FaqList,
  WaitlistBand,
  WaitlistButton,
  type Faq,
} from "@/components/site/product";
import { AuditReport, ScorePanel } from "@/components/site/seo-report";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/seo-audit")({
  head: () =>
    seo(
      "SEO Audit and Keyword Tool, Coming Soon | United Technologies",
      "Audit your website, find on-page issues, get keyword recommendations and a fix list in order of priority. Join the waitlist.",
    ),
  component: SeoAudit,
});

const QUESTIONS = [
  "Why don't we show up in search?",
  "Which page is the problem?",
  "What should we fix first?",
];

const FEATURES = [
  {
    title: "Automated website audit",
    text: "Enter your address and the tool goes through your pages, so you don't have to check them one by one.",
  },
  {
    title: "On-page issue detection",
    text: "Missing descriptions, repeated titles, broken links and images without text are found and listed.",
  },
  {
    title: "Keyword recommendations",
    text: "See the words your customers search for and the page where each one belongs.",
  },
  {
    title: "Suggestions you can act on",
    text: "Every issue comes with a clear instruction, written for people who don't do SEO for a living.",
  },
  {
    title: "A prioritised fix list",
    text: "The most important fixes sit at the top. Start there and work down.",
  },
];

const STEPS = [
  ["Enter your website", "Type in your web address. That is all the audit needs to begin."],
  ["Run the audit", "The tool reads your pages and checks each one for problems."],
  ["Review issues", "See what was found, sorted by how much it matters."],
  ["Apply suggestions", "Make the changes yourself or hand the list to your developer."],
];

const AUDIENCE = ["Business owners", "Marketers", "Agencies", "Online stores"];

const FAQS: Faq[] = [
  {
    question: "Do I need to know SEO to use it?",
    answer:
      "No. Issues and suggestions are being written in plain words, so a business owner can follow them.",
  },
  {
    question: "Will it change my website by itself?",
    answer:
      "No. It shows you what to fix and how. You or your developer decide what to change on the website.",
  },
  {
    question: "Does it promise a first-place ranking?",
    answer:
      "No honest tool can. It helps you fix what is holding your website back and choose better keywords. Search engines decide the ranking.",
  },
  {
    question: "How are the issues prioritised?",
    answer:
      "Problems that stop people from finding your pages come first. Smaller improvements come later in the list.",
  },
  {
    question: "When can I use it, and what will it cost?",
    answer:
      "It is still being built, and neither the date nor the price has been announced. Join the waitlist and we will contact you when it is ready.",
  },
];

function SeoAudit() {
  return (
    <>
      <PageHero
        badge={<ComingSoon />}
        title={
          <>
            Find what is <Gold>holding your website back.</Gold>
          </>
        }
        text="An SEO audit and keyword tool that checks your website, explains each problem and tells you where to begin."
        actions={<WaitlistButton product="seo-audit" />}
        visual={<ScorePanel />}
      />

      <Section className="pt-0 md:pt-0">
        <div className="reveal grid gap-8 border-y py-10 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <ul className="space-y-2 font-display text-xl leading-snug md:text-2xl">
            {QUESTIONS.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
          <p className="self-end leading-relaxed text-muted-foreground">
            Most website owners do not know why they are not showing up in search, or what to fix
            first. The answers are on the website. They are just hard to see.
          </p>
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeading
          title={
            <>
              Your report, <Gold>in order of importance</Gold>
            </>
          }
          text="Choose a priority to filter the list. This is a sample report for a made-up bakery."
        />
        <div className="reveal mt-8">
          <AuditReport />
        </div>
      </Section>

      <Section>
        <SectionHeading title="What the audit covers" />
        <ul className="mt-8 grid gap-4 md:grid-cols-6">
          {FEATURES.map((feature, i) => (
            <li
              key={feature.title}
              className={cn(
                "reveal lit rounded-xl border bg-card p-6",
                i < 2 ? "md:col-span-3" : "md:col-span-2",
              )}
            >
              <h3 className="text-lg">{feature.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {feature.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="raised">
        <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] md:gap-12">
          <SectionHeading
            className="md:sticky md:top-28 md:self-start"
            title="How it works"
            text="Four steps from your web address to a list of fixes."
          />
          <ol className="relative space-y-7 before:absolute before:inset-y-4 before:left-4 before:w-px before:bg-lilac/50">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="reveal relative pl-14">
                <span className="absolute top-0 left-0 grid size-8 place-items-center rounded-full border border-primary bg-card text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <h3 className="text-lg">{title}</h3>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Who it is for" />
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {AUDIENCE.map((who) => (
              <li key={who} className="lift rounded-lg border bg-card px-4 py-3.5 text-[0.95rem]">
                {who}
              </li>
            ))}
          </ul>
          <SectionHeading className="mt-16" title="Before you ask" />
          <FaqList items={FAQS} className="mt-5" />
        </div>
      </Section>

      <WaitlistBand
        product="seo-audit"
        lead="Know what to fix"
        gold="before you spend on ads."
        text="Join the waitlist and we'll contact you when the SEO Audit tool is ready."
      />
    </>
  );
}
