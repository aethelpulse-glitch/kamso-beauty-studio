import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { CtaBand, OfferCard, PageHero, SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { messages, products } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: seo(
      "Beauty Products | Kamso Beauty Salon, Aba",
      "Hair extensions, X-Pression hair, hair food, anti-dandruff and hair-growth products available at Kamso Beauty Salon in Aba. Ask on WhatsApp.",
    ),
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Beauty products at the salon"
        text="Pick up hair and care products when you visit. Availability changes, so send us a WhatsApp message to confirm what is in stock and the price."
        photo="hair-growth"
      >
        <WhatsAppButton message={messages.products}>Ask What Is Available</WhatsAppButton>
      </PageHero>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading eyebrow="In the salon" title="What we stock" />
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 90}>
              <OfferCard
                name={p.name}
                description={p.description}
                photo={p.photo}
                bookLabel="Ask availability & price"
                bookMessage={messages.product(p.name)}
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Photographs are licensed stock images for illustration. Brands and packaging in the salon may differ.
        </p>
      </section>

      <CtaBand
        title="Looking for a particular product?"
        text="Tell us what you need and we will let you know if we have it."
        message={messages.products}
        button="Ask on WhatsApp"
      />
    </>
  );
}
