import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { CtaBand, OfferCard, PageHero, SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { messages, serviceCategories } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: seo(
      "Services | Braiding, Wigs, Nails & Makeup in Aba",
      "Braiding salon in Aba for knotless braids, box braids and Ghana weaving, plus wig installation, nail services, lashes, microblading and makeup.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Hair and beauty services in Aba"
        text="Braiding, wigs and weaves, nails, lashes and makeup, all in one salon. Prices depend on the style, length and size you choose, so message us on WhatsApp for a quote."
        photo="braids-outdoor"
      >
        <WhatsAppButton>Book an Appointment</WhatsAppButton>
      </PageHero>

      <nav aria-label="Service categories" className="mx-auto mt-6 flex max-w-6xl flex-wrap gap-2.5 px-5 sm:px-8">
        {serviceCategories.map((c) => (
          <Button key={c.id} asChild variant="glass" size="pill-sm">
            <a href={`#${c.id}`}>{c.title}</a>
          </Button>
        ))}
      </nav>

      {serviceCategories.map((c) => (
        <section key={c.id} id={c.id} className="mx-auto mt-20 max-w-6xl scroll-mt-32 px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow={`${c.services.length} services`} title={c.title} text={c.intro} />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 90}>
                <OfferCard
                  name={s.name}
                  description={s.description}
                  photo={s.photo}
                  bookLabel="Book"
                  bookMessage={messages.service(s.name)}
                  priceLabel="Request price"
                  priceMessage={messages.price(s.name)}
                />
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which style to choose?"
        text="Send us a photo of the look you want on WhatsApp. We will advise you and share the price and available dates."
      />
    </>
  );
}
