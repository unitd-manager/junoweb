import { Check, CircleAlert, FileSearch, Link2, MessageCircle, Send } from "lucide-react";
import type { ReactNode } from "react";

import { ChatBubble } from "@/components/site/chat";
import { cn } from "@/lib/utils";

/** App window that holds an illustrative product screen. */
function Screen({ title, label, children }: { title: string; label: string; children: ReactNode }) {
  return (
    <figure className="relative" role="img" aria-label={label}>
      <div className="glow -inset-16" />
      <div className="relative overflow-hidden rounded-3xl border bg-background shadow-glow">
        <div className="flex items-center gap-3 border-b bg-raised/60 px-5 py-3.5">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="text-sm font-semibold">{title}</span>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </figure>
  );
}

const PIPELINE = [
  { stage: "Prospects", cards: ["Lakshmi Interiors", "Greenleaf Foods"] },
  { stage: "Emailed", cards: ["Sri Travels", "Nova Dental"] },
  { stage: "Replied", cards: ["Bright Tutors"] },
  { stage: "Meeting booked", cards: ["Coastal Homes"] },
];

export function PipelineScreen() {
  return (
    <Screen
      title="Sales pipeline"
      label="Sample screen: prospects moving from first email to a booked meeting"
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PIPELINE.map((column, i) => (
          <div key={column.stage}>
            <p className="mb-2 text-xs font-medium text-muted-foreground">{column.stage}</p>
            <div className="space-y-2">
              {column.cards.map((card) => (
                <p
                  key={card}
                  className={cn(
                    "rounded-xl border p-3 text-sm leading-snug",
                    i === 3 ? "border-primary bg-primary text-primary-foreground" : "bg-card",
                  )}
                >
                  {card}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border bg-card p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Send className="size-4 text-primary" /> Outreach email to Nova Dental
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Hi Dr. Rao, I noticed your clinic takes bookings by phone only. Here is a simple way to
          take them after hours too…
        </p>
      </div>
    </Screen>
  );
}

const CHECKS = [
  { ok: false, text: "Home page has no description", fix: "Add one" },
  { ok: false, text: "6 images are missing alt text", fix: "Describe them" },
  { ok: true, text: "Page titles are clear", fix: "Good" },
  { ok: true, text: "Works well on phones", fix: "Good" },
];

export function SeoScreen() {
  return (
    <Screen
      title="SEO audit"
      label="Sample screen: website issues with fixes and a list of recommended keywords"
    >
      <p className="flex items-center gap-2 rounded-full border bg-card px-4 py-2.5 text-sm">
        <FileSearch className="size-4 text-primary" /> yourbakery.example
      </p>
      <ul className="mt-4 divide-y">
        {CHECKS.map((check) => (
          <li key={check.text} className="flex items-center gap-3 py-3 text-sm">
            {check.ok ? (
              <Check className="size-4 shrink-0 text-muted-foreground" />
            ) : (
              <CircleAlert className="size-4 shrink-0 text-primary" />
            )}
            <span className="min-w-0 flex-1">{check.text}</span>
            <span className={cn("shrink-0", check.ok ? "text-muted-foreground" : "text-primary")}>
              {check.fix}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm font-semibold">Keywords to target</p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {["eggless cake near me", "birthday cake delivery", "bakery open now"].map((keyword) => (
          <span key={keyword} className="rounded-full bg-secondary px-3 py-1.5 text-sm">
            {keyword}
          </span>
        ))}
      </div>
    </Screen>
  );
}

export function SocialScreen() {
  return (
    <Screen
      title="Comments and DMs"
      label="Sample screen: a follower comments LINK and receives the link by direct message"
    >
      <div className="rounded-2xl border bg-card p-4">
        <p className="text-sm text-muted-foreground">On your post “New festive kurtas”</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-secondary text-sm font-semibold">
            N
          </span>
          <p className="text-sm">
            <span className="font-semibold">nisha.k</span>
            <span className="ml-2 font-bold text-primary">LINK</span>
          </p>
        </div>
        <p className="mt-3 ml-12 text-sm text-muted-foreground">You replied: Sent you a DM!</p>
      </div>
      <div className="mx-auto h-7 w-px bg-primary" />
      <div className="rounded-2xl border bg-card p-4">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <MessageCircle className="size-4 text-primary" /> Direct message
        </p>
        <div className="space-y-2">
          <ChatBubble side="out">
            Hi Nisha! Here is the link you asked for:
            <span className="mt-1.5 flex items-center gap-1.5 font-semibold underline underline-offset-4">
              <Link2 className="size-4" /> Festive kurtas
            </span>
          </ChatBubble>
          <ChatBubble side="in">Do you have size M in green?</ChatBubble>
          <ChatBubble side="out">
            Yes, size M is available in green. Shall I reserve one?
          </ChatBubble>
        </div>
      </div>
    </Screen>
  );
}

const TEAM = [
  { name: "Divya", task: "Design menu card", time: "3 hrs", load: "w-3/4", state: "In progress" },
  { name: "Karthik", task: "Update price list", time: "1 hr", load: "w-1/3", state: "Accepted" },
  { name: "Farhan", task: "Call new suppliers", time: "2 hrs", load: "w-1/2", state: "Done" },
];

export function TaskScreen() {
  return (
    <Screen
      title="Team workflow"
      label="Sample screen: tasks assigned to three people with time estimates, workload and status"
    >
      <p className="rounded-2xl border border-dashed border-input p-4 text-sm leading-relaxed">
        <span className="font-semibold text-primary">New requirement: </span>
        Launch the new menu by Friday
      </p>
      <div className="mx-auto h-5 w-px bg-primary" />
      <div className="space-y-2.5">
        {TEAM.map((row) => (
          <div key={row.name} className="rounded-2xl border bg-card p-4">
            <div className="flex items-start justify-between gap-3 text-sm">
              <div className="min-w-0">
                <p className="font-semibold">{row.task}</p>
                <p className="mt-0.5 text-muted-foreground">
                  {row.name}, about {row.time}
                </p>
              </div>
              <span className={cn("shrink-0", row.state === "Done" && "text-primary")}>
                {row.state}
              </span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-raised">
              <div className={cn("h-full rounded-full bg-lilac", row.load)} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Send className="size-4 text-primary" /> Daily report goes to the manager at 6:00 PM
      </p>
    </Screen>
  );
}
