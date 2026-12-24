import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { business, navLinks } from "@/content/site";

import { FacebookIcon, InstagramIcon, TikTokIcon } from "./icons";
import { WhatsAppButton } from "./WhatsAppButton";

export const socialLinks = [
  { ...business.social.instagram, Icon: InstagramIcon },
  { ...business.social.tiktok, Icon: TikTokIcon },
  { ...business.social.facebook, Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="relative mt-24 rounded-t-[2.5rem] bg-plum text-plum-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-10 pt-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1fr]">
        <div>
          <p className="font-display text-4xl font-semibold">Kamso</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Beauty Salon</p>
          <p className="mt-5 max-w-xs text-lg">{business.tagline}</p>
          <WhatsAppButton className="mt-6">Book on WhatsApp</WhatsAppButton>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-rose-gold">Quick links</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-block py-1.5 text-base hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-rose-gold">Contact</h2>
          <ul className="mt-4 space-y-4 text-base">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-rose-gold" />
              <span>{business.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-rose-gold" />
              <a href={business.phoneHref} className="hover:underline">
                {business.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-5 shrink-0 text-rose-gold" />
              <a href={`mailto:${business.email}`} className="break-all hover:underline">
                {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-rose-gold">Opening hours</h2>
          <ul className="mt-4 space-y-3 text-base">
            {business.hours.map((h) => (
              <li key={h.days} className="flex gap-3">
                <Clock className="mt-1 size-5 shrink-0 text-rose-gold" />
                <span>
                  <span className="block font-semibold">{h.days}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-3">
            {socialLinks.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label}: ${handle}`}
                  className="inline-flex size-12 items-center justify-center rounded-full border border-plum-foreground/40 transition-colors hover:bg-plum-foreground hover:text-plum"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-plum-foreground/20">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 pb-24 text-sm text-plum-foreground/90 sm:px-8 md:flex-row md:items-center md:justify-between md:pb-6 md:pr-64">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p>Photographs are licensed stock images from Pexels, shown to illustrate our services.</p>
        </div>
      </div>
    </footer>
  );
}
