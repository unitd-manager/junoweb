import { Link } from "@tanstack/react-router";

import { CtaBand, Gold, WhatsAppButton } from "@/components/site/primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { findProduct, type ProductId } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

export type Faq = { question: string; answer: string };

export function ComingSoon() {
  return (
    <span className="inline-block rounded-md border border-primary px-2.5 py-1 text-xs font-semibold text-primary">
      Coming Soon
    </span>
  );
}

export function WaitlistButton({ product }: { product: ProductId }) {
  return (
    <Button asChild size="lg">
      <Link to="/contact" search={{ product, waitlist: true }}>
        Join the waitlist
        <span className="sr-only"> for {findProduct(product)?.label}</span>
      </Link>
    </Button>
  );
}

export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={cn("w-full border-t", className)}>
      {items.map((item) => (
        <AccordionItem key={item.question} value={item.question}>
          <AccordionTrigger className="py-4 text-left font-sans text-base font-semibold hover:text-primary hover:no-underline">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function WaitlistBand({
  product,
  lead,
  gold,
  text,
}: {
  product: ProductId;
  lead: string;
  gold: string;
  text: string;
}) {
  return (
    <CtaBand
      title={
        <>
          {lead} <Gold>{gold}</Gold>
        </>
      }
      text={text}
    >
      <WaitlistButton product={product} />
      <WhatsAppButton />
    </CtaBand>
  );
}
