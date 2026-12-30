import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/site/brand";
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
import { BRAND, PRODUCT_LINKS } from "@/content/site";
import { cn } from "@/lib/utils";

const navLink =
  "inline-flex h-11 items-center gap-1.5 border-b-2 border-transparent text-[0.95rem] font-medium transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-ring data-[status=active]:border-primary";
const mobileLink =
  "block border-l-2 border-transparent px-3 py-2.5 text-lg font-medium focus-visible:outline-2 focus-visible:outline-ring data-[status=active]:border-primary";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onProduct = PRODUCT_LINKS.some((link) => link.to === pathname);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="shell flex h-16 items-center md:h-18 justify-between gap-4">
        <Link
          to="/"
          aria-label={`${BRAND.name}, home`}
          className="on-light self-start rounded-b-xl px-3 pt-1.5 pb-2 shadow-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:px-4"
        >
          <Logo className="h-13 md:h-16" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          <Link to="/" className={navLink} activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/about" className={navLink}>
            About Us
          </Link>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              className={cn(navLink, "group cursor-pointer", onProduct && "border-primary")}
            >
              Products
              <ChevronDown
                className="size-4 transition-transform group-data-[state=open]:rotate-180"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" sideOffset={10} className="w-84 rounded-xl p-1.5">
              {PRODUCT_LINKS.map((link) => (
                <DropdownMenuItem
                  key={link.to}
                  asChild
                  className="cursor-pointer rounded-lg px-3 py-2.5"
                >
                  <Link to={link.to} className="flex flex-col items-start gap-0.5">
                    <span className="flex w-full items-baseline justify-between gap-3 text-[0.95rem] font-semibold">
                      {link.label}
                      {link.soon && (
                        <span className="shrink-0 text-xs font-medium text-muted-foreground">
                          Coming soon
                        </span>
                      )}
                    </span>
                    <span className="text-sm text-muted-foreground">{link.blurb}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/contact" className={navLink}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-1">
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
                <Link to="/about" onClick={close} className={mobileLink}>
                  About Us
                </Link>
                <Link to="/contact" onClick={close} className={mobileLink}>
                  Contact
                </Link>
                <p className="mt-4 mb-1 px-3 text-sm text-muted-foreground">Products</p>
                {PRODUCT_LINKS.map((link) => (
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
