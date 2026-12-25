import { useEffect, useState, type PointerEvent } from "react";

// Runs before the first paint: a visitor who has already seen the entrance in this tab
// never sees it again, and nobody sees the page flash before the logo.
const firstVisitScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("kamso-intro")){d.setAttribute("data-intro","seen")}else{sessionStorage.setItem("kamso-intro","1")}}catch(e){}})()`;

const drips = [
  { left: "7%", width: 26, length: 46 },
  { left: "21%", width: 16, length: 24 },
  { left: "44%", width: 22, length: 34 },
  { left: "63%", width: 34, length: 78 },
  { left: "78%", width: 16, length: 28 },
  { left: "90%", width: 24, length: 52 },
];

/**
 * Logo entrance. The veil is part of the server-rendered page and animated purely with CSS
 * (see `.intro` in styles.css), so it is on screen from the first frame and lifts away to a
 * page that is already loaded behind it. Decorative only: hidden from assistive technology
 * and from visitors who prefer reduced motion.
 */
export function Entrance() {
  const [gone, setGone] = useState(false);
  const [skipping, setSkipping] = useState(false);

  useEffect(() => {
    const seen = document.documentElement.getAttribute("data-intro") === "seen";
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || still) {
      setGone(true);
      return;
    }
    const t = window.setTimeout(() => setGone(true), 2600);
    return () => window.clearTimeout(t);
  }, []);

  const skip = (e: PointerEvent<HTMLDivElement>) => {
    // Only before the veil has started lifting; restarting it mid-lift would make it jump.
    if (getComputedStyle(e.currentTarget).transform === "none") setSkipping(true);
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: firstVisitScript }} />
      {gone ? null : (
        <div
          aria-hidden="true"
          data-testid="entrance"
          className={skipping ? "intro intro-skip" : "intro"}
          onPointerDown={skip}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) setGone(true);
          }}
        >
          <div className="intro-veil">
            {drips.map((d) => (
              <span
                key={d.left}
                className="intro-drip"
                style={{ left: d.left, width: d.width, height: d.length }}
              />
            ))}
          </div>

          <div className="intro-logo">
            <svg viewBox="0 0 64 64" className="intro-mark" focusable="false">
              <defs>
                <linearGradient id="intro-mark-fill" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--dusty-rose)" }} />
                  <stop offset="1" style={{ stopColor: "var(--primary)" }} />
                </linearGradient>
              </defs>
              <path
                d="M10 0h44a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10h-2v6a5 5 0 0 1-10 0v-6H26v3a4 4 0 0 1-8 0v-3h-8A10 10 0 0 1 0 40V10A10 10 0 0 1 10 0Z"
                fill="url(#intro-mark-fill)"
              />
              <path
                d="M20 11h7v12.5L37.5 11H46L34.6 24.2 46.6 40H38l-8.2-11.2L27 32v8h-7V11Z"
                style={{ fill: "var(--card)" }}
              />
            </svg>
            <span className="intro-word">Kamso</span>
            <span className="intro-line" />
            <span className="intro-label">Beauty Salon</span>
          </div>
        </div>
      )}
    </>
  );
}
