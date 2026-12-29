import { Send } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** App window that holds an illustrative product screen. */
export function Screen({
  title,
  label,
  children,
}: {
  title: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="relative" role="img" aria-label={label}>
      <div className="glow -inset-16" />
      <div className="relative overflow-hidden rounded-2xl border bg-background shadow-glow">
        <div className="flex items-center gap-3 border-b bg-raised/60 px-5 py-3.5">
          <span className="size-2.5 rounded-full bg-primary" />
          <span className="text-sm font-semibold">{title}</span>
          <span className="ml-auto text-xs text-muted-foreground">Sample data</span>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </figure>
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
