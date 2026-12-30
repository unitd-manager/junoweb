import type { ReactNode } from "react";

import type { FeatureId } from "@/content/site";
import { cn } from "@/lib/utils";

/** Frame for an illustrative Juno AI screen. */
function Screen({
  title,
  aside,
  label,
  children,
}: {
  title: string;
  aside?: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <figure>
      <div
        role="img"
        aria-label={label}
        className="overflow-hidden rounded-xl border bg-background shadow-glow"
      >
        <div className="flex items-center justify-between gap-3 border-b bg-raised px-4 py-3 text-sm">
          <span className="font-semibold">{title}</span>
          {aside && <span className="text-muted-foreground">{aside}</span>}
        </div>
        <div className="p-4">{children}</div>
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">Sample data</figcaption>
    </figure>
  );
}

const STAFF = ["Reena", "Imran", "Divya"];
const HOURS = ["10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM"];
/** Column, first half-hour row, length in half hours. */
const VISITS = [
  { who: "Ananya S.", what: "Hair colour", col: 0, row: 1, span: 4, tone: "bg-secondary" },
  { who: "Deepa K.", what: "Facial", col: 0, row: 7, span: 3, tone: "bg-accent" },
  { who: "Vikram R.", what: "Beard trim", col: 1, row: 1, span: 2, tone: "bg-accent" },
  {
    who: "Rahul M.",
    what: "Haircut",
    col: 1,
    row: 4,
    span: 3,
    tone: "bg-primary text-primary-foreground",
  },
  { who: "Sana P.", what: "Hair spa", col: 1, row: 9, span: 3, tone: "bg-secondary" },
  { who: "Meera J.", what: "Manicure", col: 2, row: 3, span: 3, tone: "bg-secondary" },
  { who: "Kavya N.", what: "Threading", col: 2, row: 8, span: 2, tone: "bg-accent" },
];

/** One working day, one column per staff member. */
export function DayCalendar() {
  return (
    <Screen
      title="Aura Salon"
      aside="Wednesday, 14"
      label="Sample Juno AI calendar with a day of appointments for three staff members"
    >
      <div className="grid grid-cols-[3rem_repeat(3,minmax(0,1fr))] gap-x-2 text-center text-sm font-semibold">
        <span />
        {STAFF.map((name) => (
          <span key={name} className="pb-3">
            {name}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-[3rem_repeat(3,minmax(0,1fr))] grid-rows-[repeat(12,1.9rem)] gap-x-2">
        {HOURS.map((hour, i) => (
          <div
            key={hour}
            className="col-span-full col-start-1 border-t pt-1 text-xs text-muted-foreground"
            style={{ gridRow: `${i * 2 + 1} / span 2` }}
          >
            {hour}
          </div>
        ))}
        {VISITS.map((visit) => (
          <div
            key={visit.who}
            className={cn("m-0.5 overflow-hidden rounded-md px-2 py-1.5 text-xs", visit.tone)}
            style={{ gridColumn: visit.col + 2, gridRow: `${visit.row} / span ${visit.span}` }}
          >
            <span className="block truncate font-semibold">{visit.who}</span>
            <span className="block truncate">{visit.what}</span>
          </div>
        ))}
      </div>
    </Screen>
  );
}

function Row({ main, sub, end }: { main: string; sub: string; end: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b py-3 first:pt-0 last:border-0 last:pb-0">
      <span className="min-w-0">
        <span className="block font-semibold">{main}</span>
        <span className="block text-sm text-muted-foreground">{sub}</span>
      </span>
      <span className="shrink-0 text-sm">{end}</span>
    </div>
  );
}

function Tag({ gold, children }: { gold?: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "rounded-md px-2 py-1 text-xs font-semibold",
        gold ? "bg-primary text-primary-foreground" : "bg-accent",
      )}
    >
      {children}
    </span>
  );
}

function BookingScreen() {
  return (
    <Screen
      title="Book a haircut"
      aside="45 min"
      label="Sample booking page with free times for Saturday"
    >
      <p className="text-sm text-muted-foreground">Saturday, 17</p>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
        {["10:00", "11:30", "1:00", "2:30", "4:30", "6:00"].map((slot) => (
          <span
            key={slot}
            className={cn(
              "rounded-md border py-2.5",
              slot === "4:30" && "border-primary bg-primary font-semibold text-primary-foreground",
            )}
          >
            {slot}
          </span>
        ))}
      </div>
      <p className="mt-4 rounded-md bg-accent py-2.5 text-center text-sm font-semibold">
        Confirm 4:30 PM
      </p>
    </Screen>
  );
}

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SHIFTS: [string, number[]][] = [
  ["Reena", [1, 1, 1, 0, 1, 1]],
  ["Imran", [0, 1, 1, 1, 1, 1]],
  ["Divya", [1, 1, 0, 1, 1, 1]],
];

function StaffScreen() {
  return (
    <Screen title="Staff" aside="This week" label="Sample weekly staff schedule">
      <div className="grid grid-cols-[3.5rem_repeat(6,minmax(0,1fr))] items-center gap-1.5 text-center text-xs">
        <span />
        {WEEK.map((day) => (
          <span key={day} className="text-muted-foreground">
            {day}
          </span>
        ))}
        {SHIFTS.map(([name, days]) => [
          <span key={name} className="text-left text-sm font-semibold">
            {name}
          </span>,
          ...days.map((on, i) => (
            <span
              key={`${name}-${WEEK[i]}`}
              className={cn(
                "rounded-md py-3",
                on ? "bg-secondary" : "border border-dashed text-muted-foreground",
              )}
            >
              {on ? "10–7" : "Off"}
            </span>
          )),
        ])}
      </div>
    </Screen>
  );
}

const SCREENS: Record<FeatureId, () => ReactNode> = {
  booking: BookingScreen,
  appointments: DayCalendar,
  staff: StaffScreen,
  inquiries: () => (
    <Screen title="Inquiries" aside="2 waiting" label="Sample list of customer inquiries">
      <Row main="Priya N." sub="Do you do bridal make-up?" end={<Tag gold>New</Tag>} />
      <Row main="Arjun V." sub="Price for a family package?" end={<Tag gold>New</Tag>} />
      <Row main="Fatima R." sub="Is Sunday evening free?" end={<Tag>Booked</Tag>} />
    </Screen>
  ),
  clients: () => (
    <Screen title="Ananya S." aside="+91 90000 00000" label="Sample client record with past visits">
      <div className="mb-4 flex flex-wrap gap-2">
        <Tag>Regular</Tag>
        <Tag>Prefers Reena</Tag>
      </div>
      <Row main="Hair colour" sub="14 January, with Reena" end="₹2,400" />
      <Row main="Haircut" sub="9 December, with Reena" end="₹600" />
    </Screen>
  ),
  pos: () => (
    <Screen title="Order" aside="Rahul M." label="Sample bill for a haircut and a product">
      <Row main="Haircut" sub="With Imran" end="₹500" />
      <Row main="Hair serum" sub="1 item" end="₹350" />
      <div className="mt-4 flex items-center justify-between rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground">
        <span>Take payment</span>
        <span>₹850</span>
      </div>
    </Screen>
  ),
  campaigns: () => (
    <Screen title="New campaign" aside="Draft" label="Sample win-back message being prepared">
      <Row main="Send to" sub="No visit in the last 60 days" end={<Tag>Segment</Tag>} />
      <p className="mt-4 rounded-lg rounded-tl-none bg-secondary p-3.5 text-[0.95rem]">
        Hi Kavya, it's been a while. Book this week and your hair spa is 10% off.
      </p>
    </Screen>
  ),
};

export function FeatureScreen({ id }: { id: FeatureId }) {
  const Visual = SCREENS[id];
  return <Visual />;
}
