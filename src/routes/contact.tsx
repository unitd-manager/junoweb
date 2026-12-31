import { createFileRoute } from "@tanstack/react-router";

import { ContactForm } from "@/components/site/contact-form";
import { GoldRing, Gold, Ribbons } from "@/components/site/primitives";
import { BRAND } from "@/content/site";
import { findProduct } from "@/lib/enquiry";
import { seo } from "@/lib/seo";

type ContactSearch = { product?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const product = findProduct(String(search["product"] ?? ""));
    return product ? { product: product.id } : {};
  },
  head: () =>
    seo(
      "Contact United Technologies by email",
      "Ask about Juno AI or email United Technologies support.",
    ),
  component: Contact,
});

function Contact() {
  const { product = "" } = Route.useSearch();

  return (
    <section className="relative isolate overflow-hidden">
      <Ribbons className="-z-10 opacity-40" />
      <GoldRing className="-bottom-40 -left-40 -z-10 size-80" />
      <div className="shell grid gap-10 py-12 md:grid-cols-[1fr_1.25fr] md:py-16 lg:gap-20">
        <div>
          <h1 className="text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
            Talk to us about <Gold>Juno AI.</Gold>
          </h1>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            Share a little about your business and we'll help you choose a plan and get started.
            Form messages are sent from our email address below. Include your email so we can reply;
            no sign-in is needed.
          </p>
          <div className="mt-7">
            <a
              href={BRAND.emailHref}
              className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {BRAND.email}
            </a>
          </div>
        </div>
        <ContactForm key={product} product={product} />
      </div>
    </section>
  );
}
