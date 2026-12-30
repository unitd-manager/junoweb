import { Link } from "@tanstack/react-router";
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
      <section id={id} className={cn("relative py-14 md:py-20", className)}>
        <div className="shell relative">{children}</div>
      </section>
    );
  }
  return (
    <section id={id} className={cn("relative", className)}>
      <Curve />
      <div className="-my-px bg-card py-8 md:py-12">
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
      className={cn("block h-8 w-full md:h-14", className)}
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
      <h2 className="text-2xl leading-tight md:text-3xl">{title}</h2>
      {text && <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}

/** Plain list with small gold markers. */
export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("list-disc space-y-2 pl-5 marker:text-primary", className)}>
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PageHero({
  badge,
  title,
  text,
  actions,
  visual,
}: {
  badge?: ReactNode;
  title: ReactNode;
  text: string;
  actions?: ReactNode;
  visual: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Ribbons className="-z-10 [mask-image:linear-gradient(to_right,transparent_40%,black_70%)] opacity-70 max-lg:opacity-25" />
      <div className="glow -top-40 right-[-10%] -z-10 size-[44rem]" />
      <div className="shell grid items-center gap-12 pt-12 pb-14 md:grid-cols-[1.1fr_1fr] md:gap-10 md:pt-16 md:pb-20 lg:gap-16">
        <div className="md:self-start md:pt-4 lg:pt-10">
          {badge && <div className="mb-4">{badge}</div>}
          <h1 className="text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">{title}</h1>
          <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground lg:text-lg">{text}</p>
          {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <div className="min-w-0">{visual}</div>
      </div>
    </section>
  );
}

export function GetStartedButton({
  label = "Get Started",
  variant = "default",
}: {
  label?: string;
  variant?: "default" | "outline";
}) {
  return (
    <Button asChild size="lg" variant={variant}>
      <Link to="/contact">{label}</Link>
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
      <a href={BRAND.phoneHref}>Call {BRAND.phoneDisplay}</a>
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
    <section className="shell py-12 md:py-16">
      <div className="reveal relative isolate overflow-hidden rounded-2xl border bg-linear-to-br from-secondary via-raised to-card px-6 py-10 md:px-12 md:py-14">
        <Ribbons className="-z-10 [mask-image:linear-gradient(to_right,transparent_35%,black_75%)] opacity-60" />
        <GoldRing className="-right-16 -bottom-24 -z-10 hidden size-72 md:block" />
        <h2 className="max-w-2xl text-2xl leading-tight md:text-[2.125rem]">{title}</h2>
        <p className="mt-3 max-w-lg leading-relaxed">{text}</p>
        <div className="mt-7 flex flex-wrap gap-3">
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
