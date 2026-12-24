import { createFileRoute } from "@tanstack/react-router";

import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { academyProgrammes, messages } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: seo(
      "Beauty Academy | Beauty Training in Aba",
      "Beauty training in Aba at Kamso Beauty Salon: hair braiding, wig making, nail technology, eyelash extensions, microblading, makeup and more.",
    ),
  }),
  component: AcademyPage,
});

function AcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="Beauty academy"
        title="Train with Kamso Beauty Salon"
        text="Learn practical beauty skills in a working salon. Our academy offers training programmes across hair, wigs, nails, lashes, brows, makeup and product formulation."
        photo="makeup-trad"
      >
        <WhatsAppButton message={messages.training}>Enquire About Training</WhatsAppButton>
      </PageHero>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Training programmes"
            title="Choose what you want to learn"
            text="Message us on WhatsApp for the current fees, start dates and how each programme is arranged."
          />
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {academyProgrammes.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 3) * 90} className="h-full">
                <article className="glass-card tilt flex h-full flex-col overflow-hidden rounded-[1.75rem] p-2.5">
                  <div className="photo-zoom aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                    <Photo name={p.photo} sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw" />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <h3 className="text-2xl text-foreground">{p.name}</h3>
                    <p className="mt-2 flex-1 text-base text-muted-foreground">{p.description}</p>
                    <WhatsAppButton size="pill-sm" message={messages.programme(p.name)} className="mt-5 self-start">
                      Enquire
                    </WhatsAppButton>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Photographs are licensed stock images that illustrate the skills taught.
        </p>
      </section>

      <CtaBand
        title="Start your beauty career"
        text="Tell us which programme interests you and we will send you the details on WhatsApp."
        message={messages.training}
        button="Enquire About Training"
      />
    </>
  );
}
