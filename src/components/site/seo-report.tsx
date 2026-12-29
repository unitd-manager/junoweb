import { useState } from "react";

import { cn } from "@/lib/utils";

const SCORE = 62;

/** Audit score panel for the top of the page. */
export function ScorePanel() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="glow -inset-16" />
      <div className="relative rounded-2xl border bg-background p-6 shadow-glow">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="truncate rounded-md bg-card px-3 py-2">yourbakery.example</span>
          <span className="shrink-0 text-xs text-muted-foreground">Sample data</span>
        </div>
        <div
          className="relative mx-auto mt-6 max-w-64"
          role="img"
          aria-label={`Sample audit score: ${SCORE} out of 100`}
        >
          <svg viewBox="0 0 200 112" fill="none" strokeLinecap="round" strokeWidth="12">
            <path d="M14 102a86 86 0 0 1 172 0" className="stroke-raised" />
            <path
              d="M14 102a86 86 0 0 1 172 0"
              pathLength={100}
              strokeDasharray="100 200"
              strokeDashoffset={100 - SCORE}
              className="gauge-fill stroke-primary"
            />
          </svg>
          <p className="absolute inset-x-0 bottom-0 text-center">
            <span className="block text-4xl font-semibold">{SCORE}</span>
            <span className="text-sm text-muted-foreground">out of 100</span>
          </p>
        </div>
        <dl className="mt-6 grid grid-cols-3 divide-x border-t pt-5 text-center">
          {[
            ["Fix first", "2"],
            ["Fix next", "2"],
            ["Fix later", "2"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 text-xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const PRIORITIES = ["All", "Fix first", "Fix next", "Fix later"] as const;
type Priority = (typeof PRIORITIES)[number];

const ISSUES: { priority: Priority; issue: string; fix: string }[] = [
  {
    priority: "Fix first",
    issue: "Home page has no description",
    fix: "Add two lines that say what you sell and where",
  },
  {
    priority: "Fix first",
    issue: "Menu page is missing from search",
    fix: "Allow search engines to read it",
  },
  { priority: "Fix next", issue: "Two pages share one title", fix: "Give each page its own title" },
  {
    priority: "Fix next",
    issue: "Six images have no alt text",
    fix: "Describe each photo in a few words",
  },
  { priority: "Fix later", issue: "Old blog links lead nowhere", fix: "Point them to live pages" },
  {
    priority: "Fix later",
    issue: "Contact page has little text",
    fix: "Add timings and your area",
  },
];

const KEYWORDS = [
  ["eggless cake near me", "Home page", "High"],
  ["birthday cake delivery", "Cakes page", "High"],
  ["custom cake order", "Cakes page", "Medium"],
  ["bakery open now", "Contact page", "Medium"],
];

/** Full audit report: issues you can filter by priority, and a keyword table. */
export function AuditReport() {
  const [priority, setPriority] = useState<Priority>("All");
  const shown = ISSUES.filter((item) => priority === "All" || item.priority === priority);

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-glow">
      <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5 text-sm">
        <span className="font-semibold">Audit report</span>
        <span className="text-xs text-muted-foreground">Sample data</span>
      </div>
      <div className="grid lg:grid-cols-[1.3fr_1fr]">
        <div className="p-5 lg:min-h-[28rem] lg:border-r">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter issues by priority">
            {PRIORITIES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === priority}
                onClick={() => setPriority(option)}
                className={cn(
                  "h-10 cursor-pointer rounded-md border px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  option === priority
                    ? "border-primary bg-primary font-semibold text-primary-foreground"
                    : "hover:border-lilac",
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <ul className="mt-3 divide-y">
            {shown.map((item) => (
              <li key={item.issue} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 py-3">
                <p className="text-[0.95rem] font-medium">{item.issue}</p>
                <span
                  className={cn(
                    "text-xs leading-6",
                    item.priority === "Fix first" ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {item.priority}
                </span>
                <p className="text-sm text-muted-foreground">{item.fix}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t p-5 lg:border-t-0">
          <table className="w-full text-left text-sm">
            <caption className="mb-3 text-left font-semibold">Recommended keywords</caption>
            <thead className="text-xs text-muted-foreground">
              <tr className="border-b">
                <th className="py-2 pr-2 font-medium">Keyword</th>
                <th className="py-2 pr-2 font-medium">Use it on</th>
                <th className="py-2 font-medium">Match</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {KEYWORDS.map(([keyword, page, match]) => (
                <tr key={keyword}>
                  <td className="py-3 pr-2 font-medium">{keyword}</td>
                  <td className="py-3 pr-2 text-muted-foreground">{page}</td>
                  <td className={cn("py-3", match === "High" && "text-primary")}>{match}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
