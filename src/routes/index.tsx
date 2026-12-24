import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gem, HandHeart, Heart, ShieldCheck, Sparkles, Star, ThumbsUp } from "lucide-react";

import { LiquidGlass, type Drip } from "@/components/site/LiquidGlass";
import { Parallax } from "@/components/site/Parallax";
import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand, OfferCard, SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { photos } from "@/content/photos";
import { business, messages, popularServices, reasons, reviewThemes } from "@/content/site";
import { seo } from "@/lib/seo";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: business.name,
  slogan: business.tagline,
  description:
    "Beauty salon in Aba offering braiding, hair styling, wig making and installation, nails, lashes, microblading, makeup and beauty training.",
  telephone: "+2348108292577",
  email: business.email,
  founder: { "@type": "Person", name: business.owner },
  address: {
    "@type": "PostalAddress",
    streetAddress: "13 Ezenwagbara Road, off Faulks Road, close to Ariaria Junction",
    addressLocality: "Aba",
    addressRegion: "Abia State",
    postalCode: "450102",
    addressCountry: "NG",
  },
  areaServed: "Aba, Abia State, Nigeria",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "19:00" },
  ],
  sameAs: [business.social.instagram.href, business.social.tiktok.href],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo(
      "Kamso Beauty Salon | Beauty & Hair Salon in Aba",
      "Beauty salon in Aba for knotless braids, Ghana weaving, wig installation, nails, lashes and makeup. Book Kamso Beauty Salon on WhatsApp today.",
    ),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
  component: Index,
});

const heroDrips: Drip[] = [
  { at: 0.1, width: 38, length: 62 },
  { at: 0.21, width: 22, length: 30 },
  { at: 0.36, width: 28, length: 42 },
  { at: 0.7, width: 22, length: 28 },
  { at: 0.82, width: 42, length: 70 },
  { at: 0.93, width: 24, length: 34 },
];

const reasonIcons = [Sparkles, Gem, ShieldCheck, HandHeart, Heart, ThumbsUp];

const featured = [
  { photo: "braids-beads", span: "row-span-2" },
  { photo: "afro-glam", span: "" },
  { photo: "nails-rings", span: "" },
  { photo: "bantu-knots", span: "" },
  { photo: "braids-updo", span: "" },
] as const;

function Index() {
  const heroWide = photos["curly-afro"];
  const heroTall = photos["hero-braids"];

  return (
    <>
      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-3 pt-28 sm:px-6 sm:pt-32">
        <Parallax speed={-0.06} className="absolute left-0 top-24 z-10 hidden sm:block xl:-left-10">
          <div className="glass-orb float-slow size-20 lg:size-28" />
        </Parallax>
        <Parallax speed={0.08} className="absolute right-0 top-[46%] z-10 hidden md:block xl:-right-8">
          <div className="glass-orb float-slower size-14 lg:size-20" />
        </Parallax>

        <div className="relative">
          <LiquidGlass radius={40} drips={heroDrips} contentClassName="p-2.5 sm:p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.9rem] sm:aspect-[16/11] md:aspect-[16/9.5] lg:aspect-[16/8.6]">
              <picture>
                <source media="(min-width: 768px)" srcSet={heroWide.src} width={heroWide.width} height={heroWide.height} />
                <img
                  src={heroTall.src}
                  srcSet={`${heroTall.srcSmall} 640w, ${heroTall.src} ${heroTall.width}w`}
                  sizes="(min-width: 768px) 1100px, 94vw"
                  width={heroTall.width}
                  height={heroTall.height}
                  alt="Woman with a beautiful hairstyle, styled and photographed in soft light"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_18%] md:object-[70%_30%]"
                />
              </picture>
              <div
                aria-hidden
                className="absolute inset-0 hidden bg-linear-to-r from-plum/90 via-plum/60 to-transparent md:block"
              />
            </div>
          </LiquidGlass>

          {/* Second photograph in a round glass lens, as in the reference */}
          <Parallax speed={-0.04} className="absolute -bottom-16 left-[56%] z-10 hidden lg:block">
            <div className="size-44 rounded-full border border-white/90 bg-white/40 p-2 shadow-[0_24px_50px_-20px_var(--plum)] backdrop-blur-md">
              <div className="size-full overflow-hidden rounded-full">
                <Photo name="hero-braids" priority sizes="176px" alt="" className="object-[50%_22%]" />
              </div>
            </div>
          </Parallax>

          <div className="relative px-2 pt-20 md:absolute md:inset-y-0 md:left-0 md:flex md:w-[56%] md:items-center md:px-0 md:pl-12 md:pt-0 lg:w-[52%] lg:pl-16">
            <div>
              <p className="eyebrow md:text-champagne">Beauty salon in Aba</p>
              <h1 className="mt-4 text-[2.75rem] text-foreground sm:text-6xl md:text-5xl md:text-plum-foreground lg:text-6xl">
                Your Beauty Is Our Top Priority.
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground md:text-base md:text-plum-foreground lg:text-lg">
                Welcome to Kamso Beauty Salon, where beauty, creativity and professional care come together. Discover
                beautiful hairstyles and premium beauty services designed to make you feel confident and beautiful.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <WhatsAppButton>Book an Appointment</WhatsAppButton>
                <Button asChild variant="default" size="pill" className="md:hidden">
                  <Link to="/services">
                    Explore Our Services <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="onDark" size="pill" className="hidden md:inline-flex">
                  <Link to="/services">
                    Explore Our Services <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reputation strip */}
      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8 md:mt-32" aria-label="Reputation">
        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-3">
            {[
              { big: `${business.reputation.googleRating}/5`, small: `Google rating from ${business.reputation.googleReviewCount} reviews` },
              { big: business.reputation.facebookRecommendation, small: "Recommended on Facebook" },
              { big: "7 days", small: "Open every day of the week" },
            ].map((s) => (
              <li key={s.small} className="glass-card flex items-center gap-4 rounded-3xl px-6 py-5">
                <span className="whitespace-nowrap font-display text-4xl font-semibold text-primary">{s.big}</span>
                <span className="text-base font-medium text-foreground">{s.small}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Popular services */}
      <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Popular services"
            title="Loved by our clients"
            text="From neat braids to flawless makeup, these are the services our clients in Aba ask for most."
          />
          <Button asChild variant="outline" size="pill" className="border-input bg-card">
            <Link to="/services">
              All services <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 90}>
              <OfferCard
                name={s.name}
                description={s.description}
                photo={s.photo}
                bookLabel="Book now"
                bookMessage={messages.service(s.name)}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About intro */}
      <section className="mx-auto mt-28 grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-lg pb-12 pr-10 sm:pr-16">
          <div className="tilt overflow-hidden rounded-[2rem] border border-white/90 shadow-[var(--shadow-lift)]">
            <div className="aspect-[4/5]">
              <Photo name="braiding-salon" sizes="(min-width: 1024px) 440px, 80vw" />
            </div>
          </div>
          <div className="glass-card absolute bottom-0 right-0 w-[52%] rounded-[1.75rem] p-2">
            <div className="aspect-square overflow-hidden rounded-[1.25rem]">
              <Photo name="salon-pink" sizes="(min-width: 1024px) 240px, 44vw" />
            </div>
          </div>
        </Reveal>
        <Reveal>
          <SectionHeading
            eyebrow="About the salon"
            title="Beauty, creativity and professional care"
            text="Kamso Beauty Salon is led by Chiamaka Kamso and dedicated to professional beauty services, customer satisfaction and helping every client look and feel their best."
          />
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            You will find us on Ezenwagbara Road, off Faulks Road, close to Ariaria Junction, in a clean and
            comfortable space where you are attended to with patience.
          </p>
          <Button asChild size="pill" className="mt-8">
            <Link to="/about">
              More about us <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>

      {/* Featured gallery */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured styles"
            title="A look at the styles we create"
            text="Braids, natural hair, nails and more. Browse the gallery for ideas before your appointment."
          />
          <Button asChild variant="outline" size="pill" className="border-input bg-card">
            <Link to="/gallery">
              View gallery <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <Reveal className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] sm:gap-5 lg:grid-cols-3 lg:auto-rows-[17rem]">
          {featured.map((f) => (
            <Link
              key={f.photo}
              to="/gallery"
              aria-label={`Open the gallery: ${photos[f.photo].alt}`}
              className={`photo-zoom block overflow-hidden rounded-[1.75rem] border border-white/90 shadow-[var(--shadow-glass)] ${f.span}`}
            >
              <Photo name={f.photo} sizes="(min-width: 1024px) 360px, 46vw" className="object-[50%_25%]" />
            </Link>
          ))}
        </Reveal>
      </section>

      {/* Why choose us */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why choose us"
            title="Care you can see in the finish"
            text="Every appointment is handled with the same standards, whether it is a quick polish or a full day of braiding."
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = reasonIcons[i] ?? Sparkles;
            return (
              <li key={r.title}>
                <Reveal delay={(i % 3) * 90} className="glass-card h-full rounded-[1.75rem] p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-2xl text-foreground">{r.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{r.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Reviews */}
      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-10 rounded-[2.5rem] bg-plum p-8 text-plum-foreground sm:p-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[0.8125rem] font-bold uppercase tracking-[0.2em] text-rose-gold">Customer reviews</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">What our clients appreciate</h2>
            <div className="mt-8 flex items-center gap-4">
              <span className="font-display text-7xl font-semibold">{business.reputation.googleRating}</span>
              <div>
                <div className="flex gap-1 text-rose-gold" role="img" aria-label="Rated 4.7 out of 5 on Google">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-6 fill-current" />
                  ))}
                </div>
                <p className="mt-1 text-base">
                  Google rating from {business.reputation.googleReviewCount} reviews
                </p>
              </div>
            </div>
            <p className="mt-4 text-lg">
              {business.reputation.facebookRecommendation} recommendation on Facebook.
            </p>
            <Button asChild variant="onDark" size="pill" className="mt-8">
              <Link to="/reviews">
                Read more <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="grid content-center gap-3">
            {reviewThemes.map((t) => (
              <li key={t.title} className="rounded-2xl border border-plum-foreground/25 bg-plum-foreground/10 px-5 py-4">
                <p className="text-lg font-semibold">{t.title}</p>
                <p className="mt-1 text-base text-plum-foreground/90">{t.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Academy intro */}
      <section className="mx-auto mt-28 grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="Beauty academy"
            title="Learn the craft with Kamso"
            text="Our beauty training academy teaches hair braiding, wig making, nail technology, lashes, microblading, makeup and hair product formulation."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton message={messages.training}>Enquire About Training</WhatsAppButton>
            <Button asChild variant="outline" size="pill" className="border-input bg-card">
              <Link to="/academy">
                See programmes <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <div className="glass-card tilt rounded-[2rem] p-2.5">
            <div className="aspect-[3/2] overflow-hidden rounded-[1.5rem]">
              <Photo name="makeup-artist" sizes="(min-width: 1024px) 540px, 92vw" />
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
