import { CalendarCheck2, MessageCircleMore } from "lucide-react";

import { JunoPhone } from "@/components/site/juno-phone";

const VISUALS = {
  overview: [
    { icon: CalendarCheck2, title: "8 bookings today", detail: "Your day at a glance" },
    { icon: MessageCircleMore, title: "Reminder sent", detail: "WhatsApp · 10:30 AM" },
  ],
  features: [
    { icon: CalendarCheck2, title: "Booking confirmed", detail: "Saturday · 4:30 PM" },
    { icon: MessageCircleMore, title: "Follow-up handled", detail: "No manual messages" },
  ],
} as const;

export function JunoHeroVisual({ variant }: { variant: keyof typeof VISUALS }) {
  return (
    <div className="relative mx-auto flex min-h-[31rem] w-full max-w-[32rem] items-center justify-center [perspective:1200px]">
      <div className="glow -inset-8" />
      <div className="juno-hero-float relative z-10 w-full max-w-[20rem]">
        <div className="[transform:rotateY(-10deg)_rotateX(5deg)] [transform-style:preserve-3d]">
          <JunoPhone className="max-w-[18rem] sm:max-w-[20rem]" />
        </div>
      </div>
      {VISUALS[variant].map(({ icon: Icon, title, detail }, index) => (
        <div
          key={title}
          aria-hidden="true"
          className={`absolute z-20 hidden items-center gap-3 rounded-2xl border bg-card/95 p-3.5 shadow-gold backdrop-blur-md sm:flex ${
            index === 0 ? "top-[19%] left-0" : "right-0 bottom-[16%]"
          } [transform:translateZ(4rem)]`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Icon className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold">{title}</span>
            <span className="block text-xs text-muted-foreground">{detail}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
