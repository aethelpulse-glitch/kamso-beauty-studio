import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { business } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo(
      "About Kamso Beauty Salon | Hair Salon in Aba",
      "Meet Kamso Beauty Salon, led by Chiamaka Kamso: a hair and beauty salon in Aba known for professional service, attention to detail and neat results.",
    ),
  }),
  component: AboutPage,
});

const highlights = [
  { title: "Professional service", text: "Every client is received and attended to professionally, from consultation to the final look." },
  { title: "Attention to detail", text: "We take time over partings, lengths, shaping and finishing, because the small things show." },
  { title: "Clean and comfortable environment", text: "Our salon is kept clean and comfortable so that you can relax during your appointment." },
  { title: "Friendly customer care", text: "We listen to what you want, advise honestly and treat you with patience and respect." },
  { title: "Beautiful and neat results", text: "Our goal is a neat, beautiful result that you are proud to wear." },
  { title: "Years of experience in Aba", text: "We have years of experience serving customers in Aba and continue to grow with them." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Where your beauty comes first"
        text="Kamso Beauty Salon is a beauty and hair salon in Aba, dedicated to professional beauty services, customer satisfaction and creativity."
        photo="braiding-client"
      >
        <WhatsAppButton>Book an Appointment</WhatsAppButton>
      </PageHero>

      <section className="mx-auto mt-16 grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="glass-card tilt mx-auto max-w-md rounded-[2rem] p-2.5">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Photo name="afro-studio" sizes="(min-width: 1024px) 430px, 88vw" />
            </div>
          </div>
        </Reveal>
        <Reveal>
          <SectionHeading eyebrow="Our story" title={`Led by ${business.owner}`} />
          <div className="mt-6 space-y-5 text-lg text-muted-foreground">
            <p>
              Kamso Beauty Salon is owned and led by {business.owner}, our lead stylist. The salon was built on a
              simple promise: {business.tagline.toLowerCase()}
            </p>
            <p>
              We are dedicated to professional beauty services, customer satisfaction and creativity. Whether you
              come in for braids, a wig, nails, lashes or makeup, our aim is to help you look and feel your best.
            </p>
            <p>
              Alongside the salon, we run a beauty training academy for those who want to learn the craft, and we
              stock a selection of hair and beauty products.
            </p>
          </div>
          <Button asChild size="pill" className="mt-8">
            <Link to="/services">
              Explore our services <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What we stand for"
            title="The standards behind every appointment"
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => (
            <li key={h.title}>
              <Reveal delay={(i % 3) * 90} className="glass-card h-full rounded-[1.75rem] p-7">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-2xl text-foreground">{h.title}</h3>
                <p className="mt-2 text-base text-muted-foreground">{h.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {(["salon-bright", "braids-sky", "nails-tech"] as const).map((name) => (
            <div key={name} className="photo-zoom aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/90 shadow-[var(--shadow-glass)] sm:aspect-[3/4]">
              <Photo name={name} sizes="(min-width: 640px) 31vw, 92vw" />
            </div>
          ))}
        </Reveal>
        <p className="mt-4 text-sm text-muted-foreground">
          Photographs on this website are licensed stock images that illustrate our services.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
