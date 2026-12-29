import { RotateCcw } from "lucide-react";
import { useState, type CSSProperties } from "react";

import { ChatBubble } from "@/components/site/chat";
import { Button } from "@/components/ui/button";

const at = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/** Animated sample: a "LINK" comment on a post turns into a direct message. */
export function SocialDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="relative">
      <div className="glow -inset-16" />
      <div key={run} className="relative grid items-start gap-4 sm:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border bg-background shadow-glow">
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="font-semibold">meera.boutique</span>
            <span className="text-xs text-muted-foreground">Sample data</span>
          </div>
          <div className="flex aspect-[5/4] flex-col justify-end bg-linear-to-br from-secondary via-raised to-card p-4">
            <p className="font-display text-2xl leading-tight">
              New festive
              <br />
              kurtas are here
            </p>
            <p className="mt-2 text-sm">
              Comment <span className="font-bold">LINK</span> to see them all
            </p>
          </div>
          <div className="min-h-32 space-y-3 p-4 text-sm">
            <p className="chat-in" style={at(0.8)}>
              <span className="font-semibold">nisha.k</span>{" "}
              <span className="font-bold text-primary">LINK</span>
            </p>
            <p className="chat-in border-l-2 pl-3 text-muted-foreground" style={at(2)}>
              <span className="font-semibold text-foreground">meera.boutique</span> Sent you a DM,
              Nisha!
            </p>
          </div>
        </div>
        <div
          className="chat-in overflow-hidden rounded-2xl border bg-background shadow-glow sm:mt-14"
          style={at(2.8)}
        >
          <p className="border-b px-4 py-3 text-sm font-semibold">Direct message</p>
          <div className="space-y-2 p-3">
            <ChatBubble side="out" delay={3.5}>
              Hi Nisha! Here is the link:{" "}
              <span className="font-semibold underline underline-offset-4">Festive kurtas</span>
            </ChatBubble>
            <ChatBubble side="in" delay={5}>
              Do you have size M in green?
            </ChatBubble>
            <ChatBubble side="out" delay={6.4}>
              Yes, size M is available in green. Shall I reserve one for you?
            </ChatBubble>
            <ChatBubble side="in" delay={7.8}>
              Yes please
            </ChatBubble>
          </div>
        </div>
      </div>
      <div className="relative mt-2 flex justify-center">
        <Button variant="ghost" onClick={() => setRun((value) => value + 1)}>
          <RotateCcw aria-hidden="true" />
          Replay
        </Button>
      </div>
    </div>
  );
}
