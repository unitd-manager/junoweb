import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { WhatsAppIcon } from "@/components/site/brand";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/content/site";
import { cn } from "@/lib/utils";

/** Gold emphasis for key headline words. */
export function Gold({ children }: { children: ReactNode }) {
  return <span className="text-primary">{children}</span>;
}

/** Flowing bundle of purple lines used behind heroes and call-to-action bands. */
export function Ribbons({ className, count = 16 }: { className?: string; count?: number }) {
  return (
    <svg
      viewBox="0 0 1400 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      <g className="drift origin-center">
        {Array.from({ length: count }, (_, i) => (
          <path
            key={i}
            d={`M-80 ${560 - i * 9} C 220 ${680 - i * 26}, 420 ${180 + i * 17}, 760 ${330 + i * 7} S 1180 ${40 + i * 24}, 1500 ${190 - i * 12}`}
            className={i === 5 ? "stroke-primary" : "stroke-lilac"}
            strokeOpacity={i === 5 ? 0.65 : 0.12 + (i % 6) * 0.06}
            strokeWidth={i === 5 ? 1.5 : 1.2}
          />
        ))}
      </g>
    </svg>
  );
}

/** Thin gold ring with a small bead on its edge. */
export function GoldRing({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
    >
      <circle cx="100" cy="100" r="92" className="stroke-primary" strokeOpacity="0.55" />
      <circle cx="35" cy="35" r="5" className="fill-primary" />
    </svg>
  );
}

type SectionProps = {
  id?: string;
  tone?: "base" | "raised";
  className?: string;
  children: ReactNode;
};

/** Page section. The raised tone opens and closes with a flowing curve. */
export function Section({ id, tone = "base", className, children }: SectionProps) {
  if (tone === "base") {
    return (
      <section id={id} className={cn("relative py-20 md:py-28", className)}>
        <div className="shell relative">{children}</div>
      </section>
    );
  }
  return (
    <section id={id} className={cn("relative", className)}>
      <Curve />
      <div className="-my-px bg-card py-12 md:py-20">
        <div className="shell relative">{children}</div>
      </div>
      <Curve className="rotate-180" />
    </section>
  );
}

function Curve({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("block h-10 w-full md:h-20", className)}
    >
      <path d="M0 90V62C260 6 520 0 780 34s460 34 660-20V90Z" className="fill-card" />
    </svg>
  );
}

export function SectionHeading({
  title,
  text,
  className,
}: {
  title: ReactNode;
  text?: string;
  className?: string;
}) {
  return (
    <div className={cn("reveal max-w-2xl", className)}>
      <h2 className="text-4xl leading-[1.1] md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}

export function IconDisc({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-full border border-primary/50 bg-background text-primary",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

export function PageHero({
  title,
  text,
  actions,
  visual,
}: {
  title: ReactNode;
  text: string;
  actions?: ReactNode;
  visual: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Ribbons className="-z-10 [mask-image:linear-gradient(to_right,transparent_40%,black_70%)] opacity-70 max-lg:opacity-25" />
      <div className="glow -top-40 right-[-10%] -z-10 size-[44rem]" />
      <div className="shell grid items-center gap-14 pt-14 pb-20 md:pt-20 md:pb-28 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <h1 className="text-[2.75rem] leading-[1.04] sm:text-6xl xl:text-7xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {text}
          </p>
          {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <div className="min-w-0">{visual}</div>
      </div>
    </section>
  );
}

export function GetStartedButton({ label = "Get Started" }: { label?: string }) {
  return (
    <Button asChild size="lg">
      <Link to="/contact">
        {label}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function WhatsAppButton({ label = "Chat on WhatsApp" }: { label?: string }) {
  return (
    <Button asChild size="lg" variant="outline">
      <a href={BRAND.whatsappHref} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {label}
      </a>
    </Button>
  );
}

export function CallButton() {
  return (
    <Button asChild size="lg" variant="outline">
      <a href={BRAND.phoneHref}>
        <Phone aria-hidden="true" />
        Call {BRAND.phoneDisplay}
      </a>
    </Button>
  );
}

export function CtaBand({
  title,
  text,
  children,
}: {
  title: ReactNode;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section className="shell py-16 md:py-24">
      <div className="reveal relative isolate overflow-hidden rounded-[2rem] border bg-linear-to-br from-secondary via-raised to-card px-6 py-14 md:px-16 md:py-20">
        <Ribbons className="-z-10 [mask-image:linear-gradient(to_right,transparent_35%,black_75%)] opacity-60" />
        <GoldRing className="-right-16 -bottom-24 -z-10 hidden size-96 md:block" />
        <h2 className="max-w-2xl text-4xl leading-[1.08] md:text-6xl">{title}</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          {children ?? (
            <>
              <GetStartedButton />
              <WhatsAppButton />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
