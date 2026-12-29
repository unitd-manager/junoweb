import { Pause, Play } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";

import { Screen } from "@/components/site/tool-screens";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STAGES = ["Prospects", "Contacted", "Following up", "Replied", "Meeting booked"];
const LEADS = ["Coastal Homes", "Bright Tutors", "Nova Dental", "Sri Travels", "Greenleaf Foods"];
const WAITING = [
  ["Lakshmi Interiors", "Metro Prints"],
  ["Asha Textiles", "Peak Fitness"],
  ["Urban Nest"],
  ["Orchid Events"],
  [],
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const LAST = STAGES.length - 1;

/** Pipeline board whose leads step from stage to stage, with the matching meeting calendar. */
export function PipelineBoard() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setStep((value) => value + 1), 2800);
    return () => clearInterval(id);
  }, [playing]);

  // Lead 0 starts one stage from the end; each step moves every lead one stage on.
  const leads = LEADS.map((name, i) => {
    const position = LAST - i + step;
    return {
      name,
      stage: position % STAGES.length,
      round: Math.floor(position / STAGES.length),
    };
  });
  const booked = leads.find((lead) => lead.stage === LAST)?.name;
  const meetingDay = step % DAYS.length;

  return (
    <div>
      <Screen
        title="Sales pipeline"
        label="Sample pipeline board: leads move from prospects to a booked meeting, which appears in the calendar"
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_15rem]">
          <div className="relative grid auto-rows-[4rem] md:auto-rows-auto md:grid-cols-5">
            {STAGES.map((stage, i) => (
              <div
                key={stage}
                className="flex items-center border-b md:block md:min-h-64 md:border-r md:border-b-0 md:px-1.5 md:last:border-r-0"
              >
                <p className="w-2/5 text-xs text-muted-foreground md:w-auto md:px-1">{stage}</p>
                <div className="hidden space-y-2 pt-18 md:block">
                  {(WAITING[i] ?? []).map((name) => (
                    <p
                      key={name}
                      className="rounded-lg bg-card px-2.5 py-2 text-xs text-muted-foreground"
                    >
                      {name}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {leads.map((lead) => (
              <p
                key={`${lead.name}-${lead.round}`}
                style={{ "--s": lead.stage } as CSSProperties}
                className={cn(
                  "chat-in absolute top-[calc(var(--s)*4rem_+_0.625rem)] left-2/5 flex h-11 w-3/5 items-center rounded-lg border px-3 text-sm font-medium transition-all duration-700 ease-in-out md:top-7 md:left-[calc(var(--s)*20%_+_0.375rem)] md:h-14 md:w-[calc(20%_-_0.75rem)] md:px-2.5 md:text-[0.8rem] md:leading-tight",
                  lead.stage === LAST
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-lilac/60 bg-raised",
                )}
              >
                {lead.name}
              </p>
            ))}
          </div>
          <div className="rounded-xl border bg-card p-4">
            <p className="text-sm font-semibold">Meeting calendar</p>
            <ul className="mt-2 divide-y text-sm">
              {DAYS.map((day, i) => (
                <li key={day} className="flex h-10 items-center gap-3">
                  <span className="w-8 text-muted-foreground">{day}</span>
                  {i === meetingDay && booked && (
                    <span
                      key={booked}
                      className="chat-in min-w-0 flex-1 truncate rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground"
                    >
                      11:00 {booked}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Screen>
      <div className="relative mt-2 flex justify-end">
        <Button variant="ghost" onClick={() => setPlaying((value) => !value)}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? "Pause board" : "Play board"}
        </Button>
      </div>
    </div>
  );
}
