import { createFileRoute, Link } from "@tanstack/react-router";
import { ChartNoAxesColumn, Check, FileSearch, ListTodo, MessagesSquare } from "lucide-react";
import type { ComponentType } from "react";

import {
  CtaBand,
  Gold,
  IconDisc,
  PageHero,
  Section,
  WhatsAppButton,
} from "@/components/site/primitives";
import {
  PipelineScreen,
  SeoScreen,
  SocialScreen,
  TaskScreen,
} from "@/components/site/tool-screens";
import { Button } from "@/components/ui/button";
import type { ProductId } from "@/lib/enquiry";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/automation-tools")({
  head: () =>
    seo(
      "Business Automation Tools, Coming Soon | United Technologies",
      "Join the waitlist for an AI sales pipeline, SEO audits, social media replies and team task workflow, built for small and growing businesses in India.",
    ),
  component: AutomationTools,
});

type Tool = {
  id: ProductId;
  title: string;
  text: string;
  points: string[];
  Visual: ComponentType;
};

const TOOLS: Tool[] = [
  {
    id: "sales-pipeline",
    title: "AI-Powered Sales Pipeline",
    text: "Go from a name on a list to a meeting on your calendar, on one platform.",
    points: [
      "Find prospects and send personalised outreach emails",
      "Nurture leads and follow up automatically",
      "Track responses and book meetings",
    ],
    Visual: PipelineScreen,
  },
  {
    id: "seo-audit",
    title: "SEO Audit and Keyword Optimization",
    text: "Find out what is holding your website back in search, and what to do about it.",
    points: [
      "Audit your website and find on-page issues",
      "Get keyword recommendations",
      "See suggested improvements in plain words",
    ],
    Visual: SeoScreen,
  },
  {
    id: "social-engagement",
    title: "Social Media Engagement",
    text: "When someone comments “LINK”, they get the link by DM. No one waits for you to come online.",
    points: [
      "AI replies to comments and DMs",
      "Links sent by DM when someone comments a keyword",
      "Chatbots that answer questions and explain your products and services",
    ],
    Visual: SocialScreen,
  },
  {
    id: "task-workflow",
    title: "Task and Team Workflow",
    text: "Write down what needs to be done. The tool plans it, assigns it and keeps you posted.",
    points: [
      "Turn work requirements into tasks with time estimates",
      "Assign and schedule by availability and workload",
      "Track notifications, acknowledgements and progress",
      "Collect daily updates and send reports to the manager",
    ],
    Visual: TaskScreen,
  },
];

const JUMPS = [
  { id: "sales-pipeline", label: "Sales pipeline", icon: ChartNoAxesColumn },
  { id: "seo-audit", label: "SEO audit", icon: FileSearch },
  { id: "social-engagement", label: "Social media", icon: MessagesSquare },
  { id: "task-workflow", label: "Team workflow", icon: ListTodo },
];

function ComingSoon() {
  return (
    <span className="inline-block rounded-full border border-primary px-3.5 py-1 text-sm font-semibold text-primary">
      Coming Soon
    </span>
  );
}

function AutomationTools() {
  return (
    <>
      <PageHero
        title={
          <>
            The next four jobs we're <Gold>taking off your list.</Gold>
          </>
        }
        text="Sales, search, social media and team work. These tools are in the works, and the waitlist is open for each one."
        visual={
          <nav aria-label="Automation tools">
            <ul className="overflow-hidden rounded-3xl border bg-card/90">
              {JUMPS.map((jump) => (
                <li key={jump.id} className="border-b last:border-b-0">
                  <a
                    href={`#${jump.id}`}
                    className="flex items-center gap-4 p-4 transition-colors hover:bg-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:p-5"
                  >
                    <IconDisc icon={jump.icon} />
                    <span className="font-display text-xl sm:text-2xl">{jump.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      {TOOLS.map(({ id, title, text, points, Visual }, i) => (
        <Section key={id} id={id} tone={i % 2 === 0 ? "raised" : "base"}>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={cn("reveal", i % 2 === 1 && "lg:order-2")}>
              <ComingSoon />
              <h2 className="mt-5 text-4xl leading-[1.1] md:text-5xl">{title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>
              <ul className="mt-6 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-8">
                <Link to="/contact" search={{ product: id, waitlist: true }}>
                  Join the waitlist
                  <span className="sr-only"> for {title}</span>
                </Link>
              </Button>
            </div>
            <div className="reveal min-w-0">
              <Visual />
            </div>
          </div>
        </Section>
      ))}
      <CtaBand
        title={
          <>
            Need something <Gold>automated today?</Gold>
          </>
        }
        text="WhatsApp Automation and Juno AI are the places to start while these tools are being built."
      >
        <Button asChild size="lg">
          <Link to="/whatsapp-automation">See WhatsApp Automation</Link>
        </Button>
        <WhatsAppButton />
      </CtaBand>
    </>
  );
}
