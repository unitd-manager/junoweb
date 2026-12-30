import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/site/brand";
import { BRAND, JUNO_LINKS } from "@/content/site";

const footerLink =
  "inline-flex min-h-10 items-center rounded-md text-[0.95rem] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none";

export function SiteFooter() {
  return (
    <footer className="on-lilac">
      <div className="shell grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 md:grid-cols-[1.45fr_0.8fr_0.8fr_1fr] md:items-start">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo className="h-16 md:h-18" />
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground md:max-w-[13rem]">
            {BRAND.tagline}
          </p>
        </div>
        <nav aria-label="Juno AI">
          <h2 className="text-lg">Juno AI</h2>
          <ul className="mt-2">
            {JUNO_LINKS.map((link) => (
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
          <h2 className="text-lg">Email support</h2>
          <ul className="mt-2">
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
