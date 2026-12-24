import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, MapPin, Star, ThumbsUp } from "lucide-react";

import { Photo } from "@/components/site/Photo";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand, SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { business, messages, reviewThemes } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: seo(
      "Reviews | Kamso Beauty Salon, Aba",
      "Kamso Beauty Salon in Aba is rated 4.7 out of 5 on Google from 22 reviews, with a 100% recommendation on Facebook. See what clients appreciate.",
    ),
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  const { googleRating, googleReviewCount, facebookRecommendation } = business.reputation;

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-32 sm:px-8 sm:pt-36">
        <SectionHeading
          as="h1"
          eyebrow="Reviews"
          title="Trusted by our clients in Aba"
          text="Our reputation is built one appointment at a time. Here is how clients rate Kamso Beauty Salon and what they mention most."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal className="glass-card rounded-[2rem] p-8">
            <p className="eyebrow">Google</p>
            <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
              <span className="font-display text-7xl font-semibold leading-none text-primary">{googleRating}</span>
              <span className="pb-2 text-2xl font-semibold text-foreground">out of 5</span>
            </div>
            <div className="mt-4 flex gap-1 text-rose-gold-deep" role="img" aria-label={`Rated ${googleRating} out of 5`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-7 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-lg text-foreground">Based on {googleReviewCount} Google reviews.</p>
          </Reveal>
          <Reveal delay={90} className="glass-card rounded-[2rem] p-8">
            <p className="eyebrow">Facebook</p>
            <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
              <span className="font-display text-7xl font-semibold leading-none text-primary">
                {facebookRecommendation}
              </span>
              <span className="pb-2 text-2xl font-semibold text-foreground">recommended</span>
            </div>
            <ThumbsUp className="mt-4 size-7 text-rose-gold-deep" aria-hidden />
            <p className="mt-4 text-lg text-foreground">Recommendation score on our Facebook page.</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Feedback themes"
              title="What clients mention most"
              text="These are the themes that come up again and again in customer feedback."
            />
          </Reveal>
          <ul className="mt-8 space-y-4">
            {reviewThemes.map((t, i) => (
              <li key={t.title}>
                <Reveal delay={i * 60} className="glass-card flex gap-4 rounded-3xl p-6">
                  <BadgeCheck className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden />
                  <div>
                    <h3 className="text-2xl text-foreground">{t.title}</h3>
                    <p className="mt-1 text-base text-muted-foreground">{t.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="lg:sticky lg:top-36">
          <div className="glass-card tilt rounded-[2rem] p-2.5">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem]">
              <Photo name="knotless-long" sizes="(min-width: 1024px) 460px, 92vw" className="object-[50%_15%]" />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <Reveal className="rounded-[2.5rem] bg-plum p-8 text-plum-foreground sm:p-12">
          <h2 className="max-w-2xl text-4xl sm:text-5xl">Have you visited us?</h2>
          <p className="mt-4 max-w-xl text-lg">
            Your feedback helps us serve you better and helps other customers find a salon they can trust.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {business.googleReviewUrl ? (
              <Button asChild variant="onDark" size="pill">
                <a href={business.googleReviewUrl} target="_blank" rel="noopener noreferrer">
                  <Star /> Leave a Google review
                </a>
              </Button>
            ) : null}
            <Button asChild variant="onDark" size="pill">
              <a href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer">
                <MapPin /> Find us on Google Maps
              </a>
            </Button>
            <WhatsAppButton message={messages.feedback}>Share your feedback</WhatsAppButton>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
