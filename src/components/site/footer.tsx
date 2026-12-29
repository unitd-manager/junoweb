import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { Logo, WhatsAppIcon } from "@/components/site/brand";
import { BRAND, PRODUCT_LINKS } from "@/content/site";

const footerLink =
  "inline-flex min-h-11 items-center gap-2.5 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.3fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-xs text-muted-foreground">{BRAND.tagline}</p>
        </div>
        <nav aria-label="Products">
          <h2 className="text-xl">Products</h2>
          <ul className="mt-3">
            {PRODUCT_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-xl">Company</h2>
          <ul className="mt-3">
            <li>
              <Link to="/" className={footerLink}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/contact" className={footerLink}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="text-xl">Talk to us</h2>
          <ul className="mt-3">
            <li>
              <a href={BRAND.phoneHref} className={footerLink}>
                <Phone className="size-4 text-primary" aria-hidden="true" />
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                <WhatsAppIcon className="size-4 text-primary" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="shell border-t py-6 text-sm text-muted-foreground">
        © {BRAND.name}. All rights reserved.
      </div>
    </footer>
  );
}
