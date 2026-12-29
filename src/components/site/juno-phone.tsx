import { Bell, CalendarDays, ChartNoAxesColumn, House, Plus, Users } from "lucide-react";

import { GoldRing } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const DAYS = [
  ["Mon", "12"],
  ["Tue", "13"],
  ["Wed", "14"],
  ["Thu", "15"],
  ["Fri", "16"],
] as const;

const VISITS = [
  { time: "10:00", name: "Ananya S.", service: "Hair colour", staff: "With Reena", now: false },
  { time: "11:30", name: "Rahul M.", service: "Haircut", staff: "With Imran", now: true },
  { time: "1:00", name: "Deepa K.", service: "Facial", staff: "With Reena", now: false },
];

const TABS = [House, CalendarDays, Users, ChartNoAxesColumn];

/** Illustrative Juno AI screen, drawn in the site theme. */
export function JunoPhone({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Sample Juno AI screen showing today's appointments, bookings and sales"
      className={cn("relative mx-auto w-full max-w-[21rem]", className)}
    >
      <div className="glow -inset-28" />
      <GoldRing className="-top-10 -left-16 size-64 md:-left-28 md:size-80" />
      <div className="relative overflow-hidden rounded-[2.75rem] border-[8px] border-raised bg-background shadow-glow">
        <div className="rounded-b-[2rem] bg-linear-to-br from-secondary to-raised px-5 pt-7 pb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Good morning</p>
              <p className="font-display text-2xl">Aura Salon</p>
            </div>
            <span className="grid size-10 place-items-center rounded-full bg-background/50">
              <Bell className="size-5 text-primary" />
            </span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-background/50 p-3.5">
              <p className="text-xs">Bookings today</p>
              <p className="mt-1 text-2xl font-semibold">8</p>
            </div>
            <div className="rounded-2xl bg-primary p-3.5 text-primary-foreground">
              <p className="text-xs font-medium">Sales today</p>
              <p className="mt-1 text-2xl font-semibold">₹6,200</p>
            </div>
          </div>
        </div>
        <div className="px-4 pt-5 pb-4">
          <div className="grid grid-cols-5 gap-1.5 text-center">
            {DAYS.map(([day, date]) => (
              <div
                key={day}
                className={cn(
                  "rounded-xl py-2 text-xs",
                  day === "Wed" ? "bg-primary text-primary-foreground" : "bg-card",
                )}
              >
                {day}
                <span className="block text-base font-semibold">{date}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {VISITS.map((visit) => (
              <div
                key={visit.name}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border p-3",
                  visit.now ? "border-primary bg-card" : "bg-card/60",
                )}
              >
                <span className={cn("w-11 text-sm font-semibold", visit.now && "text-primary")}>
                  {visit.time}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{visit.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {visit.service}. {visit.staff}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-between border-t bg-card px-7 py-4">
          {TABS.map((Tab, i) => (
            <Tab
              key={i}
              className={cn(
                "size-5",
                i === 0 ? "text-primary" : "text-muted-foreground",
                i === 1 && "mr-6",
                i === 2 && "ml-6",
              )}
            />
          ))}
          <span className="absolute left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-primary text-primary-foreground">
            <Plus className="size-5" />
          </span>
        </div>
      </div>
    </div>
  );
}
