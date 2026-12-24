import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A drip hanging from the bottom edge. `at` is the horizontal position (0–1). */
export type Drip = { at: number; width: number; length: number };

const n = (v: number) => Math.round(v * 10) / 10;

type PlacedDrip = { x: number; a: number; len: number };

function placeDrips(w: number, rb: number, drips: Drip[]): PlacedDrip[] {
  const placed: PlacedDrip[] = [];
  let limit = w - rb;
  const sorted = drips
    .map((d) => ({ x: d.at * w, a: d.width / 2, len: d.length }))
    .sort((p, q) => q.x - p.x);
  for (const d of sorted) {
    const f = d.a * 1.5;
    if (d.x + d.a + f > limit || d.x - d.a - f < rb) continue;
    placed.push(d);
    limit = d.x - d.a - f;
  }
  return placed;
}

function buildPath(w: number, h: number, rt: number, rb: number, drips: PlacedDrip[]): string {
  const p: string[] = [`M${n(rt)},0 H${n(w - rt)}`];
  if (rt) p.push(`Q${n(w)},0 ${n(w)},${n(rt)}`);
  p.push(`V${n(h - rb)} Q${n(w)},${n(h)} ${n(w - rb)},${n(h)}`);
  for (const d of drips) {
    const f = d.a * 1.5;
    const right = d.x + d.a;
    const left = d.x - d.a;
    const tip = h + Math.max(d.len - d.a, f);
    p.push(`H${n(right + f)}`);
    p.push(`C${n(right + f * 0.35)},${n(h)} ${n(right)},${n(h + f * 0.3)} ${n(right)},${n(h + f)}`);
    p.push(`V${n(tip)} A${n(d.a)},${n(d.a)} 0 0 1 ${n(left)},${n(tip)} V${n(h + f)}`);
    p.push(`C${n(left)},${n(h + f * 0.3)} ${n(left - f * 0.35)},${n(h)} ${n(left - f)},${n(h)}`);
  }
  p.push(`H${n(rb)} Q0,${n(h)} 0,${n(h - rb)} V${n(rt)}`);
  if (rt) p.push(`Q0,0 ${n(rt)},0`);
  p.push("Z");
  return p.join(" ");
}

type Props = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  drips?: Drip[];
  radius?: number;
  /** Sits flush against the top of the screen: square top corners. */
  flatTop?: boolean;
};

/**
 * Translucent "liquid glass" panel whose bottom edge melts into drips.
 * The drips hang below the element's own box, so they never push content around.
 */
export function LiquidGlass({
  children,
  className,
  contentClassName,
  drips = [],
  radius = 28,
  flatTop = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const clipId = useId();
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const maxLen = drips.reduce((m, d) => Math.max(m, d.length), 0) + 4;
  const rt = flatTop ? 0 : radius;
  const placed = size ? placeDrips(size.w, radius, drips) : [];
  const d = size ? buildPath(size.w, size.h, rt, radius, placed) : null;

  return (
    <div ref={ref} className={cn("relative isolate", className)}>
      {size && d ? (
        <>
          <svg
            aria-hidden
            width={size.w}
            height={size.h + maxLen}
            className="pointer-events-none absolute left-0 top-0 -z-10 overflow-visible text-primary opacity-25"
            style={{ filter: "blur(16px)", transform: "translateY(12px)" }}
          >
            <path d={d} fill="currentColor" />
          </svg>
          <div
            aria-hidden
            className="liquid-fill pointer-events-none absolute left-0 top-0 -z-10"
            style={{ width: size.w, height: size.h + maxLen, clipPath: `path("${d}")` }}
          />
          <svg
            aria-hidden
            width={size.w}
            height={size.h + maxLen}
            className="pointer-events-none absolute left-0 top-0 -z-10 overflow-visible"
          >
            <defs>
              <clipPath id={clipId}>
                <path d={d} />
              </clipPath>
            </defs>
            <g clipPath={`url(#${clipId})`} fill="none">
              <path d={d} stroke="white" strokeOpacity={0.5} strokeWidth={6} />
              <path d={d} className="stroke-rose-gold" strokeOpacity={0.45} strokeWidth={2} />
              <path d={d} stroke="white" strokeOpacity={0.95} strokeWidth={1.5} />
            </g>
            {placed.map((p) => (
              <ellipse
                key={p.x}
                cx={p.x - p.a * 0.3}
                cy={size.h + Math.max(p.len - p.a * 1.5, p.a)}
                rx={Math.max(p.a * 0.16, 1)}
                ry={Math.max(p.a * 0.42, 2)}
                fill="white"
                fillOpacity={0.85}
              />
            ))}
          </svg>
        </>
      ) : (
        <div
          aria-hidden
          className="liquid-fill pointer-events-none absolute inset-0 -z-10 border border-white/80"
          style={{ borderRadius: flatTop ? `0 0 ${radius}px ${radius}px` : radius }}
        />
      )}
      <div className={cn("relative", contentClassName)}>{children}</div>
    </div>
  );
}
