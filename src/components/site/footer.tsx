import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/site/brand";
import { BRAND, PRODUCT_LINKS } from "@/content/site";

const footerLink =
  "inline-flex min-h-10 items-center text-[0.95rem] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="shell grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 md:grid-cols-[1.5fr_1.6fr_1fr_1.2fr]">
        <div>
          <div className="on-light w-fit rounded-xl px-4 py-3">
            <Logo className="h-20" />
          </div>
          <p className="mt-4 max-w-60 text-[0.95rem] text-muted-foreground">{BRAND.tagline}</p>
        </div>
        <nav aria-label="Products">
          <h2 className="text-lg">Products</h2>
          <ul className="mt-2">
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
          <h2 className="text-lg">Company</h2>
          <ul className="mt-2">
            <li>
              <Link to="/" className={footerLink}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={footerLink}>
                About Us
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
          <h2 className="text-lg">Talk to us</h2>
          <ul className="mt-2">
            <li>
              <a href={BRAND.phoneHref} className={footerLink}>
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
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={BRAND.emailHref} className={`${footerLink} break-all`}>
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="shell">
        <p className="border-t py-5 text-sm text-muted-foreground">
          © {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
