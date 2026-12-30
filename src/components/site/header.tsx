import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, ShoppingCart } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/brand";
import { useCart } from "@/components/site/cart-store";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BRAND, JUNO_LINKS } from "@/content/site";
import { cn } from "@/lib/utils";

const navLink =
  "relative inline-flex h-11 items-center gap-1.5 px-1 text-[0.95rem] font-medium text-foreground/80 transition-colors after:absolute after:inset-x-1 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:text-foreground hover:after:scale-x-100 focus-visible:text-primary focus-visible:outline-none data-[status=active]:text-foreground data-[status=active]:after:scale-x-100";
const mobileLink =
  "block rounded-lg px-3 py-2.5 text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:outline-none data-[status=active]:bg-accent data-[status=active]:text-accent-foreground";
const junoMenuLinks = JUNO_LINKS.filter((link) => link.to !== "/pricing");

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { item, hydrated } = useCart();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onJuno = junoMenuLinks.some((link) => link.to === pathname);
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
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              className={cn(
                navLink,
                "group cursor-pointer appearance-none border-0 bg-transparent",
                onJuno && "text-foreground after:scale-x-100",
              )}
            >
              Juno AI
              <ChevronDown
                className="size-4 transition-transform group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" sideOffset={10} className="w-72 rounded-xl p-1.5">
              {junoMenuLinks.map((link) => (
                <DropdownMenuItem
                  key={link.to}
                  asChild
                  className="cursor-pointer rounded-lg px-3 py-2.5"
                >
                  <Link to={link.to} className="flex flex-col items-start gap-0.5">
                    <span className="text-[0.95rem] font-semibold">{link.label}</span>
                    <span className="text-sm text-muted-foreground">{link.blurb}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/pricing" className={navLink}>
            Pricing
          </Link>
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
                <Link to="/pricing" onClick={close} className={mobileLink}>
                  Pricing
                </Link>
                <Link to="/about" onClick={close} className={mobileLink}>
                  About Us
                </Link>
                <Link to="/contact" onClick={close} className={mobileLink}>
                  Contact
                </Link>
                <p className="mt-4 mb-1 px-3 text-sm text-muted-foreground">Juno AI</p>
                {junoMenuLinks.map((link) => (
                  <Link key={link.to} to={link.to} onClick={close} className={mobileLink}>
                    {link.label}
                  </Link>
                ))}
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
