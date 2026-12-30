import { createFileRoute } from "@tanstack/react-router";

import { FaqList } from "@/components/site/faq";
import { Plans } from "@/components/site/plans";
import { CtaBand, Gold, Section, SectionHeading } from "@/components/site/primitives";
import { COMPARISON } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () =>
    seo(
      "Juno AI Pricing: Starter ₹499, Pro ₹999 per month | United Technologies",
      "Compare Juno AI Starter and Pro. Starter is ₹499 per month or ₹5,988 per year. Pro is ₹999 per month or ₹11,988 per year.",
    ),
  component: Pricing,
});

const FAQS = [
  {
    question: "What are the monthly and yearly prices?",
    answer:
      "Starter is ₹499 per month or ₹5,988 per year. Pro is ₹999 per month or ₹11,988 per year. Select Monthly or Yearly above to see the amount billed for that period.",
  },
  {
    question: "Can I use POS and billing on Starter?",
    answer: "Yes, as an optional add-on for ₹199 per month. It is already included in Pro.",
  },
  {
    question: "What if I have more than one location?",
    answer: "Pro covers one location, and each extra location is ₹399 per month.",
  },
  {
    question: "Which WhatsApp messages can I send?",
    answer:
      "Starter covers reminders, confirmations and review requests, with 600 messages per month. Pro adds limited marketing messages such as offers, birthday wishes and win-backs, with 1,500 messages per month.",
  },
];

function Pricing() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="glow -top-60 right-[-5%] -z-10 size-[44rem]" />
        <div className="shell pt-12 pb-14 md:pt-16 md:pb-20">
          <h1 className="text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
            Juno AI <Gold>pricing</Gold>
          </h1>
          <p className="mt-4 mb-8 max-w-xl leading-relaxed text-muted-foreground lg:text-lg">
            Start small with Starter, or choose Pro for a bigger team, billing and marketing.
          </p>
          <Plans />
        </div>
      </section>

      <Section tone="raised">
        <SectionHeading title="Compare the plans" />
        <table className="mt-8 w-full table-fixed text-left text-sm md:text-[0.95rem]">
          <caption className="sr-only">Juno AI Starter and Pro, feature by feature</caption>
          <thead>
            <tr className="border-b border-primary/70 align-bottom">
              <th scope="col" className="w-[32%] py-3 pr-3 font-semibold">
                Feature
              </th>
              <th scope="col" className="py-3 pr-3 font-semibold">
                Starter
                <span className="block font-normal text-muted-foreground">₹499/month</span>
              </th>
              <th scope="col" className="py-3 font-semibold text-primary">
                Pro
                <span className="block font-normal text-muted-foreground">₹999/month</span>
              </th>
            </tr>
          </thead>
          {COMPARISON.map(({ group, rows }) => (
            <tbody key={group}>
              <tr>
                <th scope="rowgroup" colSpan={3} className="pt-8 pb-2 text-base font-semibold">
                  {group}
                </th>
              </tr>
              {rows.map(([feature, starter, pro]) => (
                <tr
                  key={feature}
                  className="border-t align-top transition-colors hover:bg-raised/60"
                >
                  <th scope="row" className="py-3.5 pr-3 font-medium text-muted-foreground">
                    {feature}
                  </th>
                  <td className="py-3.5 pr-3">{starter}</td>
                  <td className="py-3.5">{pro}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading title="Pricing questions" />
          <FaqList items={FAQS} />
        </div>
      </Section>

      <CtaBand
        title="Not sure which plan you need?"
        text="Tell us how many people and locations you have, and we'll point you to the right one."
      />
    </>
  );
}
