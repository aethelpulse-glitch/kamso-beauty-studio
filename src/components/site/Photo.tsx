import { photos, type PhotoKey } from "@/content/photos";
import { cn } from "@/lib/utils";

type Props = {
  name: PhotoKey;
  className?: string;
  /** How wide the photo is shown, e.g. "(min-width: 1024px) 33vw, 100vw". */
  sizes?: string;
  /** Above-the-fold photo: load immediately at high priority. */
  priority?: boolean;
  alt?: string;
};

/** A photo from the registry with responsive sources and lazy loading. */
export function Photo({ name, className, sizes = "100vw", priority = false, alt }: Props) {
  const p = photos[name];
  return (
    <img
      src={p.src}
      srcSet={`${p.srcSmall} 640w, ${p.src} ${p.width}w`}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt ?? p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
