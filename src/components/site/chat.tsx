import { RotateCcw } from "lucide-react";
import { useState, type CSSProperties } from "react";

import { Button } from "@/components/ui/button";

const MESSAGES = [
  {
    day: "When they book",
    text: "Hi Priya, your haircut is confirmed for Saturday at 4:30 PM.",
  },
  { day: "24 hours before", text: "Reminder: your haircut is tomorrow at 4:30 PM." },
  { day: "2 hours before", text: "See you at 4:30 PM today, Priya." },
  { day: "After the visit", text: "Thank you for coming in. Would you leave us a Google review?" },
];

/** Animated sample of the WhatsApp messages one booking sets off. */
export function ReminderChat() {
  const [run, setRun] = useState(0);
  return (
    <div>
      <div className="overflow-hidden rounded-xl border bg-background shadow-glow">
        <div className="border-b bg-raised px-4 py-3">
          <p className="font-semibold">Aura Salon</p>
          <p className="text-xs text-muted-foreground">Sample WhatsApp messages</p>
        </div>
        <ol key={run} className="space-y-4 p-4">
          {MESSAGES.map((message, i) => (
            <li
              key={message.day}
              className="chat-in"
              style={{ "--d": `${0.3 + i * 1.1}s` } as CSSProperties}
            >
              <p className="text-xs text-muted-foreground">{message.day}</p>
              <p className="mt-1.5 w-fit max-w-[90%] rounded-xl rounded-tl-none bg-secondary px-3.5 py-2.5 text-[0.95rem] leading-snug">
                {message.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <Button variant="ghost" className="mt-2" onClick={() => setRun((value) => value + 1)}>
        <RotateCcw aria-hidden="true" />
        Replay
      </Button>
    </div>
  );
}
