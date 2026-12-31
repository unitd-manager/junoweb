import {
  CalendarCheck2,
  CalendarDays,
  Check,
  CircleUserRound,
  Clock3,
  Search,
  UsersRound,
} from "lucide-react";

import { cn } from "@/lib/utils";

const APPOINTMENTS = [
  {
    id: "APT-1047",
    client: "Client 01",
    service: "Hair colour",
    time: "10:00 AM",
    status: "Booked",
  },
  {
    id: "APT-1048",
    client: "Client 02",
    service: "Consultation",
    time: "11:30 AM",
    status: "Booked",
  },
  { id: "APT-1049", client: "Client 03", service: "Facial", time: "1:00 PM", status: "Done" },
];

const WEEK = [
  ["Mon", "Working", "9 AM–5 PM"],
  ["Tue", "Working", "9 AM–5 PM"],
  ["Wed", "Working", "10 AM–6 PM"],
  ["Thu", "Working", "9 AM–5 PM"],
  ["Fri", "Working", "9 AM–5 PM"],
  ["Sat", "Working", "10 AM–4 PM"],
  ["Sun", "Off", "Day off"],
];

const sidebarLinks = ["Dashboard", "Appointments", "Bookings", "Staff"];

export function DashboardHeroVisual() {
  return (
    <figure
      role="img"
      aria-label="Sample Juno AI dashboard showing appointments, booking statuses and team scheduling"
      className="relative mx-auto w-full max-w-[43rem] [perspective:1400px]"
    >
      <div className="glow -inset-8" />
      <div className="juno-dashboard-float relative z-10 [transform:rotateY(-7deg)_rotateX(3deg)] [transform-style:preserve-3d]">
        <div className="overflow-hidden rounded-2xl border bg-card shadow-glow">
          <div className="flex items-center justify-between border-b bg-raised px-4 py-3 sm:px-5">
            <span className="font-semibold tracking-tight">
              Juno <span className="text-primary">CRM</span>
            </span>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <CircleUserRound className="size-4" aria-hidden="true" />
              Administrator
            </span>
          </div>
          <div className="grid min-h-[19rem] grid-cols-[2.75rem_minmax(0,1fr)] sm:grid-cols-[7.5rem_minmax(0,1fr)]">
            <aside className="border-r bg-background/80 p-2 sm:p-3">
              <p className="mb-3 hidden px-2 text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground sm:block">
                Workspace
              </p>
              <nav aria-label="Sample CRM menu" className="space-y-1">
                {sidebarLinks.map((label, index) => (
                  <span
                    key={label}
                    className={cn(
                      "flex h-9 items-center justify-center rounded-lg text-xs sm:justify-start sm:gap-2 sm:px-2",
                      index === 1
                        ? "bg-primary/15 font-semibold text-primary"
                        : "text-muted-foreground",
                    )}
                    title={label}
                  >
                    {index === 1 ? (
                      <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        className="size-1.5 shrink-0 rounded-full bg-current"
                        aria-hidden="true"
                      />
                    )}
                    <span className="hidden truncate sm:inline">{label}</span>
                  </span>
                ))}
              </nav>
            </aside>
            <div className="min-w-0 p-3 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">Your day at a glance</p>
                  <h2 className="mt-0.5 text-base font-semibold sm:text-lg">Appointments</h2>
                </div>
                <span className="inline-flex min-h-8 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-xs font-semibold text-primary-foreground sm:px-3">
                  <CalendarCheck2 className="size-3.5" aria-hidden="true" />
                  Add appointment
                </span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  ["Today", "08"],
                  ["Booked", "06"],
                  ["Completed", "02"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border bg-background/70 px-2 py-2 sm:px-3">
                    <p className="text-[0.65rem] text-muted-foreground sm:text-xs">{label}</p>
                    <p className="mt-0.5 text-base font-semibold sm:text-lg">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 overflow-hidden rounded-lg border bg-background/60">
                <div className="flex items-center justify-between border-b px-2.5 py-2 sm:px-3">
                  <span className="text-xs font-semibold">Upcoming visits</span>
                  <span className="flex size-6 items-center justify-center rounded-md border text-muted-foreground">
                    <Search className="size-3" aria-hidden="true" />
                  </span>
                </div>
                <div className="grid grid-cols-[1fr_1.1fr_auto] gap-2 border-b bg-raised/60 px-2.5 py-2 text-[0.6rem] font-semibold uppercase tracking-wide text-muted-foreground sm:grid-cols-[1fr_1fr_1.2fr_0.9fr] sm:px-3">
                  <span>Client</span>
                  <span>Service</span>
                  <span>Time</span>
                  <span className="hidden sm:block">Status</span>
                </div>
                {APPOINTMENTS.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="grid grid-cols-[1fr_1.1fr_auto] items-center gap-2 border-b px-2.5 py-2.5 last:border-0 sm:grid-cols-[1fr_1fr_1.2fr_0.9fr] sm:px-3"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold">
                        {appointment.client}
                      </span>
                      <span className="hidden text-[0.6rem] text-muted-foreground sm:block">
                        {appointment.id}
                      </span>
                    </span>
                    <span className="truncate text-[0.65rem] text-muted-foreground sm:text-xs">
                      {appointment.service}
                    </span>
                    <span className="whitespace-nowrap text-[0.65rem] sm:text-xs">
                      {appointment.time}
                    </span>
                    <span className="hidden sm:flex">
                      <StatusTag done={appointment.status === "Done"}>
                        {appointment.status}
                      </StatusTag>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute -bottom-5 left-2 z-20 hidden items-center gap-2.5 rounded-xl border bg-card/95 px-3.5 py-3 shadow-gold backdrop-blur-md sm:flex [transform:translateZ(3rem)]"
      >
        <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
          <UsersRound className="size-4" />
        </span>
        <span>
          <span className="block text-xs font-semibold">Team schedule</span>
          <span className="block text-[0.65rem] text-muted-foreground">Hours in one view</span>
        </span>
      </div>
      <figcaption className="mt-2 text-right text-xs text-muted-foreground">
        Illustrative interface with sample appointment data.
      </figcaption>
    </figure>
  );
}

export function WeeklySchedulePreview() {
  return (
    <figure className="reveal relative rounded-2xl border bg-card p-4 shadow-glow sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">Staff scheduling</p>
          <h3 className="mt-1 text-lg font-semibold">A clear week for your team</h3>
        </div>
        <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">
          Sample week
        </span>
      </div>
      <div className="mt-5 flex gap-1.5 overflow-x-auto border-b pb-3 text-[0.65rem] sm:gap-2 sm:text-xs">
        {["Staff", "Services", "Weekly schedule", "Availability", "Daily calendar"].map(
          (tab, index) => (
            <span
              key={tab}
              className={cn(
                "inline-flex min-h-8 shrink-0 items-center rounded-lg border px-2.5 sm:px-3",
                index === 2
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground",
              )}
            >
              {tab}
            </span>
          ),
        )}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {WEEK.map(([day, status, hours]) => (
          <div
            key={day}
            className={cn(
              "rounded-xl border p-3",
              status === "Off" ? "border-dashed bg-background/50" : "bg-background/80",
            )}
          >
            <p className="text-sm font-semibold">{day}</p>
            <p className="mt-2 flex items-center gap-1.5 text-[0.65rem] text-muted-foreground">
              {status === "Off" ? (
                <Clock3 className="size-3.5" aria-hidden="true" />
              ) : (
                <Check className="size-3.5 text-primary" aria-hidden="true" />
              )}
              {status}
            </p>
            <p className="mt-1 text-xs font-medium">{hours}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-muted-foreground">
        Illustrative interface with sample schedule details.
      </figcaption>
    </figure>
  );
}

function StatusTag({ children, done }: { children: string; done: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-1 text-[0.6rem] font-semibold",
        done ? "bg-secondary text-secondary-foreground" : "bg-primary/15 text-primary",
      )}
    >
      {children}
    </span>
  );
}
