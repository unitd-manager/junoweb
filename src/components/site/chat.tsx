import { CalendarCheck, Check, CheckCheck, RotateCcw } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";

import { GoldRing } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import type { SampleMessage } from "@/content/site";
import { cn } from "@/lib/utils";

type BubbleProps = {
  /** "out" sits on the right in purple, "in" on the left. */
  side: "in" | "out";
  time?: string;
  /** Seconds before the bubble arrives. Leave out for a still chat. */
  delay?: number;
  typing?: boolean;
  className?: string;
  children: ReactNode;
};

export function ChatBubble({ side, time, delay, typing, className, children }: BubbleProps) {
  const style = delay === undefined ? undefined : ({ "--d": `${delay}s` } as CSSProperties);
  return (
    <div
      className={cn("relative flex", side === "out" ? "justify-end" : "justify-start")}
      style={style}
    >
      {typing && (
        <span
          className="chat-typing absolute top-0 left-0 flex gap-1 rounded-2xl rounded-tl-sm bg-raised px-4 py-3.5"
          aria-hidden="true"
        >
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 rounded-full bg-muted-foreground" />
          ))}
        </span>
      )}
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.94rem] leading-snug whitespace-pre-line",
          side === "out" ? "rounded-tr-sm bg-secondary" : "rounded-tl-sm bg-raised",
          delay !== undefined && "chat-in",
          className,
        )}
      >
        {children}
        {time && (
          <span className="mt-1 flex items-center justify-end gap-1 text-xs">
            {time}
            {side === "out" && <CheckCheck className="size-3.5 text-primary" aria-hidden="true" />}
          </span>
        )}
      </div>
    </div>
  );
}

function QuickReplies({ delay, options }: { delay: number; options: string[] }) {
  return (
    <div className="chat-in flex flex-wrap gap-2" style={{ "--d": `${delay}s` } as CSSProperties}>
      {options.map((option) => (
        <span
          key={option}
          className="rounded-full border border-primary/60 px-3 py-1.5 text-sm text-primary"
        >
          {option}
        </span>
      ))}
    </div>
  );
}

function DayChip({ delay, children }: { delay?: number; children: ReactNode }) {
  return (
    <p
      className={cn(
        "mx-auto w-fit rounded-full bg-card px-3 py-1 text-xs text-muted-foreground",
        delay !== undefined && "chat-in",
      )}
      style={{ "--d": `${delay ?? 0}s` } as CSSProperties}
    >
      {children}
    </p>
  );
}

/** Animated sample conversation: a customer books, gets a confirmation, then a reminder. */
export function BookingChat() {
  const [run, setRun] = useState(0);
  return (
    <div className="relative mx-auto w-full max-w-[25rem]">
      <div className="glow -inset-24" />
      <GoldRing className="-top-12 -right-14 size-56 md:-right-20 md:size-72" />
      <div className="relative overflow-hidden rounded-[2.25rem] border-[7px] border-raised bg-background shadow-glow">
        <div className="flex items-center gap-3 bg-card px-4 py-3.5">
          <span className="grid size-10 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground">
            A
          </span>
          <div>
            <p className="font-semibold">Aura Salon</p>
            <p className="text-xs text-muted-foreground">Replies automatically</p>
          </div>
        </div>
        <div key={run} className="space-y-2.5 px-3.5 py-4">
          <DayChip>Wednesday</DayChip>
          <ChatBubble side="out" time="9:41 PM" delay={0.5}>
            Hi, can I book a haircut for Saturday?
          </ChatBubble>
          <ChatBubble side="in" time="9:41 PM" delay={2.4} typing>
            Hello Priya! These times are free on Saturday:
          </ChatBubble>
          <QuickReplies delay={2.8} options={["11:00 AM", "2:30 PM", "4:30 PM"]} />
          <ChatBubble side="out" time="9:42 PM" delay={4.2}>
            4:30 PM
          </ChatBubble>
          <ChatBubble side="in" time="9:42 PM" delay={6} typing className="w-[85%]">
            <span className="flex items-center gap-3 rounded-xl bg-background/60 p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-5" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-primary">Booking confirmed</span>
                <span className="block text-sm">Haircut, Saturday 4:30 PM</span>
              </span>
            </span>
          </ChatBubble>
          <DayChip delay={7.4}>Saturday</DayChip>
          <ChatBubble side="in" time="2:30 PM" delay={8.6} typing>
            <CalendarCheck className="mr-1.5 inline size-4 text-primary" aria-hidden="true" />
            Reminder: your haircut is today at 4:30 PM. See you soon!
          </ChatBubble>
        </div>
      </div>
      <div className="relative mt-3 flex justify-center">
        <Button variant="ghost" onClick={() => setRun((value) => value + 1)}>
          <RotateCcw aria-hidden="true" />
          Replay chat
        </Button>
      </div>
    </div>
  );
}

/** Still snippet of a business inbox: the business is on the right. */
export function ChatSnippet({ messages }: { messages: SampleMessage[] }) {
  return (
    <div className="space-y-2">
      {messages.map((message) => (
        <ChatBubble key={message.text} side={message.from === "business" ? "out" : "in"}>
          {message.text}
        </ChatBubble>
      ))}
    </div>
  );
}
