import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Photo } from "@/components/site/Photo";
import { CtaBand, SectionHeading } from "@/components/site/Sections";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { photos } from "@/content/photos";
import { galleryCategories, galleryItems, type GalleryCategory } from "@/content/site";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

function isCategory(v: unknown): v is GalleryCategory {
  return typeof v === "string" && (galleryCategories as readonly string[]).includes(v);
}

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): { category?: GalleryCategory } => {
    const c = search["category"];
    return isCategory(c) ? { category: c } : {};
  },
  head: () => ({
    meta: seo(
      "Gallery | Braids, Wigs, Nails & Makeup Styles",
      "Browse hairstyle and beauty inspiration from Kamso Beauty Salon in Aba: braids, wigs, natural hair, locs, nails, lashes and makeup.",
    ),
  }),
  component: GalleryPage,
});

const chip =
  "inline-flex h-11 items-center rounded-full border px-5 text-[0.9375rem] font-semibold transition-colors";

function GalleryPage() {
  const { category } = Route.useSearch();
  const items = category ? galleryItems.filter((g) => g.category === category) : galleryItems;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((i) => (i === null ? i : (i + dir + items.length) % items.length));
    },
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  const current = openIndex === null ? undefined : items[openIndex];
  const currentPhoto = current ? photos[current.photo] : undefined;

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-32 sm:px-8 sm:pt-36">
        <SectionHeading
          as="h1"
          eyebrow="Gallery"
          title="Style inspiration"
          text="Braids, wigs, natural hairstyles, locs, nails, lashes and makeup. Tap any photograph to view it larger, then tell us which look you would like."
        />

        <nav aria-label="Gallery categories" className="mt-8 flex flex-wrap gap-2.5">
          <Link
            to="/gallery"
            search={{}}
            resetScroll={false}
            aria-current={category ? undefined : "true"}
            className={cn(chip, category ? "border-input bg-card text-foreground hover:bg-secondary" : "border-primary bg-primary text-primary-foreground")}
          >
            All
          </Link>
          {galleryCategories.map((c) => (
            <Link
              key={c}
              to="/gallery"
              search={{ category: c }}
              resetScroll={false}
              aria-current={category === c ? "true" : undefined}
              className={cn(chip, category === c ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card text-foreground hover:bg-secondary")}
            >
              {c}
            </Link>
          ))}
        </nav>

        <ul className="mt-10 columns-2 gap-3 sm:gap-5 lg:columns-3" data-testid="gallery-grid">
          {items.map((g, i) => {
            const p = photos[g.photo];
            return (
              <li key={g.photo} className="mb-3 break-inside-avoid sm:mb-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`View larger: ${p.alt}`}
                  className="photo-zoom block w-full cursor-zoom-in overflow-hidden rounded-[1.25rem] border border-white/90 shadow-[var(--shadow-glass)] sm:rounded-[1.75rem]"
                  style={{ aspectRatio: `${p.width} / ${Math.min(p.height, p.width * 1.4)}` }}
                >
                  <Photo
                    name={g.photo}
                    priority={i < 3}
                    sizes="(min-width: 1024px) 360px, 46vw"
                    className="object-[50%_22%]"
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          Photographs are licensed stock images from Pexels that illustrate the styles and services we offer.
        </p>
      </section>

      <Dialog open={openIndex !== null} onOpenChange={(o) => (o ? undefined : setOpenIndex(null))}>
        <DialogContent className="max-h-[94vh] w-[94vw] max-w-3xl gap-3 rounded-[1.75rem] border-white/80 bg-card p-3 sm:p-4">
          {current && currentPhoto ? (
            <>
              <DialogTitle className="sr-only">{currentPhoto.alt}</DialogTitle>
              <div className="relative overflow-hidden rounded-[1.25rem] bg-muted">
                <img
                  key={current.photo}
                  src={currentPhoto.src}
                  width={currentPhoto.width}
                  height={currentPhoto.height}
                  alt={currentPhoto.alt}
                  className="mx-auto max-h-[70vh] w-auto max-w-full object-contain animate-in fade-in duration-300"
                />
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photograph"
                  className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-card/90 text-foreground shadow-md hover:bg-card"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photograph"
                  className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-card/90 text-foreground shadow-md hover:bg-card"
                >
                  <ChevronRight className="size-6" />
                </button>
              </div>
              <DialogDescription asChild>
                <div className="px-1 pb-1 pr-8 text-foreground">
                  <p className="text-base font-semibold">{currentPhoto.alt}</p>
                  <p className="text-sm text-muted-foreground">
                    {current.category} · Stock photograph by {currentPhoto.credit} on Pexels ·{" "}
                    {(openIndex ?? 0) + 1} of {items.length}
                  </p>
                </div>
              </DialogDescription>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <CtaBand
        title="Seen a style you love?"
        text="Send us the look on WhatsApp and we will confirm the price and the next available date."
      />
    </>
  );
}
