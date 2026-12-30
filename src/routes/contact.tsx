import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/contact-form";
import { CallButton, GoldRing, Gold, Ribbons, WhatsAppButton } from "@/components/site/primitives";
import { BRAND } from "@/content/site";
import { findProduct } from "@/lib/enquiry";
import { seo } from "@/lib/seo";

type ContactSearch = { product?: string; waitlist?: boolean };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const product = findProduct(String(search["product"] ?? ""));
    return {
      ...(product ? { product: product.id } : {}),
      ...(search["waitlist"] === true ? { waitlist: true } : {}),
    };
  },
  head: () =>
    seo(
      "Contact United Technologies | Call or WhatsApp",
      "Tell us what you want to automate. Send a message, call or WhatsApp United Technologies on +91 78455 17357.",
    ),
  component: Contact,
});

function Contact() {
  const { product, waitlist = false } = Route.useSearch();
  const productLabel = findProduct(product)?.label;

  return (
    <section className="relative isolate overflow-hidden">
      <Ribbons className="-z-10 opacity-40" />
      <GoldRing className="-bottom-40 -left-40 -z-10 size-80" />
      <div className="shell grid gap-10 py-12 md:grid-cols-[1fr_1.25fr] md:py-16 lg:gap-20">
        <div>
          <h1 className="text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
            {waitlist ? (
              <>
                Join the <Gold>waitlist.</Gold>
              </>
            ) : (
              <>
                Tell us what to <Gold>automate.</Gold>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            {waitlist
              ? `Leave your details and we'll contact you when ${productLabel ?? "the tool"} is ready.`
              : "Share a little about your business and the work you'd like to hand over. Prefer to talk? Call or message us."}
          </p>
          <div className="mt-7 flex flex-col items-start gap-3">
            <CallButton />
            <WhatsAppButton label={`WhatsApp ${BRAND.phoneDisplay}`} />
            <a
              href={BRAND.emailHref}
              className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {BRAND.email}
            </a>
          </div>
        </div>
        <ContactForm
          key={`${product}-${waitlist}`}
          product={product ?? ""}
          kind={waitlist ? "waitlist" : "enquiry"}
        />
      </div>
    </section>
  );
}
