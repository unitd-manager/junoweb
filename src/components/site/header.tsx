import { Link } from "@tanstack/react-router";
import { Menu, ShoppingCart } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/brand";
import { useCart } from "@/components/site/cart-store";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BRAND, JUNO_LINKS } from "@/content/site";

const navLink =
  "relative inline-flex h-11 items-center gap-1.5 px-1 text-[0.95rem] font-medium text-foreground/80 transition-colors after:absolute after:inset-x-1 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:text-foreground hover:after:scale-x-100 focus-visible:text-primary focus-visible:outline-none data-[status=active]:text-foreground data-[status=active]:after:scale-x-100";
const mobileLink =
  "block rounded-lg px-3 py-2.5 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:outline-none data-[status=active]:bg-accent data-[status=active]:text-accent-foreground";
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { item, hydrated } = useCart();
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 on-lilac border-b">
      <div className="shell flex h-16 items-center md:h-18 justify-between gap-4">
        <Link
          to="/"
          aria-label={`${BRAND.name}, home`}
          className="rounded-md focus-visible:outline-none"
        >
          <Logo className="h-12 md:h-14" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex">
          <Link to="/" className={navLink} activeOptions={{ exact: true }}>
            Home
          </Link>
          {JUNO_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={navLink}>
              {link.label}
            </Link>
          ))}
          <Link to="/about" className={navLink}>
            About Us
          </Link>
          <Link to="/contact" className={navLink}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link
              to="/cart"
              aria-label={!hydrated ? "Cart" : item ? "Cart, 1 item" : "Cart, empty"}
            >
              <ShoppingCart aria-hidden="true" />
              {hydrated && item && (
                <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-primary text-[0.7rem] font-bold text-primary-foreground">
                  1
                </span>
              )}
            </Link>
          </Button>
          <Button asChild className="max-[359px]:hidden">
            <Link to="/contact">Get Started</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="size-6!" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full overflow-y-auto sm:max-w-sm">
              <SheetHeader className="text-left">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Pages on this website</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-8">
                <Link to="/" onClick={close} className={mobileLink} activeOptions={{ exact: true }}>
                  Home
                </Link>
                {JUNO_LINKS.filter((link) => link.to !== "/pricing").map((link) => (
                  <Link key={link.to} to={link.to} onClick={close} className={mobileLink}>
                    {link.label}
                  </Link>
                ))}
                <Link to="/pricing" onClick={close} className={mobileLink}>
                  Pricing
                </Link>
                <Link to="/about" onClick={close} className={mobileLink}>
                  About Us
                </Link>
                <Link to="/contact" onClick={close} className={mobileLink}>
                  Contact
                </Link>
                <Button asChild size="lg" className="mt-8 w-full">
                  <Link to="/contact" onClick={close}>
                    Get Started
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
