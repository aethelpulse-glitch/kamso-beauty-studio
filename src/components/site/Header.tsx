import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { business, navLinks } from "@/content/site";

import { LiquidGlass, type Drip } from "./LiquidGlass";
import { WhatsAppButton } from "./WhatsAppButton";

const drips: Drip[] = [
  { at: 0.08, width: 26, length: 36 },
  { at: 0.2, width: 18, length: 22 },
  { at: 0.55, width: 20, length: 26 },
  { at: 0.7, width: 30, length: 50 },
  { at: 0.81, width: 18, length: 26 },
  { at: 0.92, width: 24, length: 38 },
];

export function Brand({ className }: { className?: string }) {
  return (
    <Link to="/" className={className} aria-label={`${business.name} home`}>
      <span className="block font-display text-[1.625rem] font-semibold leading-none tracking-tight text-primary">
        Kamso
      </span>
      <span className="mt-1 block text-[0.6875rem] font-bold uppercase leading-none tracking-[0.28em] text-rose-gold-deep">
        Beauty Salon
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
      <LiquidGlass flatTop radius={26} drips={drips} className="mx-auto max-w-6xl">
        <div className="flex h-[4.25rem] items-center justify-between gap-3 px-4 sm:px-6">
          <Brand className="shrink-0" />

          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex xl:gap-1.5">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="rounded-full px-3 py-2 text-[0.9375rem] font-semibold text-foreground transition-colors hover:bg-white/70 hover:text-primary"
                activeProps={{ className: "bg-white/80 text-primary shadow-xs" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <WhatsAppButton size="pill-sm" variant="default">
              Book Now
            </WhatsAppButton>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Open menu"
                className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/90 bg-white/70 text-foreground lg:hidden"
              >
                <Menu className="size-6" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[86vw] max-w-sm border-l-white/70 bg-background p-6">
                <SheetTitle className="font-display text-2xl text-primary">Kamso Beauty Salon</SheetTitle>
                <SheetDescription className="text-base text-muted-foreground">{business.tagline}</SheetDescription>
                <nav aria-label="Mobile" className="mt-6 flex flex-col">
                  {navLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      activeOptions={{ exact: l.to === "/" }}
                      onClick={() => setOpen(false)}
                      className="border-b border-border py-3.5 font-display text-2xl font-medium text-foreground"
                      activeProps={{ className: "text-primary" }}
                    >
                      {l.label}
                    </Link>
                  ))}
                </nav>
                <WhatsAppButton className="mt-8 w-full">Book on WhatsApp</WhatsAppButton>
                <a href={business.phoneHref} className="mt-4 block text-center text-lg font-semibold text-foreground">
                  Call {business.phoneDisplay}
                </a>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </LiquidGlass>
    </header>
  );
}
