import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { PhotoKey } from "@/content/photos";
import { messages } from "@/content/site";
import { cn } from "@/lib/utils";

import { LiquidGlass, type Drip } from "./LiquidGlass";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag className="mt-3 text-4xl text-foreground sm:text-5xl">{title}</Tag>
      {text ? <p className="mt-5 text-lg text-muted-foreground">{text}</p> : null}
    </div>
  );
}

const pageHeroDrips: Drip[] = [
  { at: 0.14, width: 30, length: 44 },
  { at: 0.32, width: 20, length: 26 },
  { at: 0.62, width: 24, length: 34 },
  { at: 0.84, width: 36, length: 60 },
];

/** Inner-page hero: heading on the left, photograph inside a dripping glass frame on the right. */
export function PageHero({
  eyebrow,
  title,
  text,
  photo,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  photo: PhotoKey;
  children?: ReactNode;
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 pt-32 sm:px-8 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-[2.75rem] text-foreground sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">{text}</p>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
      </div>
      <LiquidGlass radius={36} drips={pageHeroDrips} contentClassName="p-2.5 sm:p-3.5" className="mb-12">
        <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:aspect-[5/4]">
          <Photo name={photo} priority sizes="(min-width: 1024px) 560px, 94vw" />
        </div>
      </LiquidGlass>
    </section>
  );
}

const ctaDrips: Drip[] = [
  { at: 0.1, width: 30, length: 42 },
  { at: 0.4, width: 20, length: 26 },
  { at: 0.74, width: 36, length: 56 },
  { at: 0.9, width: 22, length: 30 },
];

/** Closing call to action used at the end of each page. */
export function CtaBand({
  title = "Ready for your next beautiful look?",
  text = "Send us a message on WhatsApp to check available dates and prices. We will be glad to welcome you.",
  message = messages.booking,
  button = "Book an Appointment",
}: {
  title?: string;
  text?: string;
  message?: string;
  button?: string;
}) {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <Reveal>
        <LiquidGlass radius={40} drips={ctaDrips} contentClassName="px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="eyebrow">Book with us</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-4xl text-foreground sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-foreground/85">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppButton message={message}>{button}</WhatsAppButton>
            <Button asChild variant="default" size="pill">
              <Link to="/contact">
                Contact us <ArrowRight />
              </Link>
            </Button>
          </div>
        </LiquidGlass>
      </Reveal>
    </section>
  );
}

/** Photo card with a title, description and booking actions. */
export function OfferCard({
  name,
  description,
  photo,
  bookMessage,
  bookLabel,
  priceMessage,
  priceLabel,
  sizes = "(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw",
}: {
  name: string;
  description: string;
  photo: PhotoKey;
  bookMessage: string;
  bookLabel: string;
  priceMessage?: string;
  priceLabel?: string;
  sizes?: string;
}) {
  return (
    <article className="glass-card tilt flex h-full flex-col overflow-hidden rounded-[1.75rem] p-2.5">
      <div className="photo-zoom aspect-[4/3] overflow-hidden rounded-[1.25rem]">
        <Photo name={photo} sizes={sizes} />
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="text-2xl text-foreground">{name}</h3>
        <p className="mt-2 flex-1 text-base text-muted-foreground">{description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <WhatsAppButton size="pill-sm" message={bookMessage}>
            {bookLabel}
          </WhatsAppButton>
          {priceMessage && priceLabel ? (
            <WhatsAppButton size="pill-sm" variant="outline" icon={false} message={priceMessage} className="border-input bg-card">
              {priceLabel}
            </WhatsAppButton>
          ) : null}
        </div>
      </div>
    </article>
  );
}
