import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/site/ContactForm";
import { socialLinks } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/Sections";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { business } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo(
      "Contact Kamso Beauty Salon | Book in Aba",
      "Book Kamso Beauty Salon, 13 Ezenwagbara Road, off Faulks Road, Aba. Call or WhatsApp +234 810 829 2577. Open Monday to Saturday 8 AM–8 PM, Sunday 12–7 PM.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-32 sm:px-8 sm:pt-36">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Book your appointment"
          text="The quickest way to book is WhatsApp. You can also call, email or send us a message with the form below."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton>Chat on WhatsApp</WhatsAppButton>
          <Button asChild size="pill">
            <a href={business.phoneHref}>
              <Phone /> Call {business.phoneDisplay}
            </a>
          </Button>
          <Button asChild variant="outline" size="pill" className="border-input bg-card">
            <a href={`mailto:${business.email}`}>
              <Mail /> Email us
            </a>
          </Button>
        </div>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-5">
          <div className="glass-card rounded-[2rem] p-7">
            <h2 className="text-3xl text-foreground">{business.name}</h2>
            <ul className="mt-6 space-y-6 text-lg text-foreground">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
                <address className="not-italic">
                  {business.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="block text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">Phone</span>
                  <a href={business.phoneHref} className="font-semibold underline-offset-4 hover:underline">
                    {business.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">Email</span>
                  <a href={`mailto:${business.email}`} className="break-all font-semibold underline-offset-4 hover:underline">
                    {business.email}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-6 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="block text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">Opening hours</span>
                  <span className="block">Monday–Saturday: 8 AM–8 PM</span>
                  <span className="block">Sunday: 12 PM–7 PM</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="glass-card rounded-[2rem] p-7">
            <h2 className="text-2xl text-foreground">Follow us</h2>
            <ul className="mt-4 space-y-2">
              {socialLinks.map(({ label, handle, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-4 rounded-2xl px-2 text-lg text-foreground hover:bg-card"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="font-semibold">{label}</span>{" "}
                      <span className="text-muted-foreground">{handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <ContactForm />
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl text-foreground sm:text-4xl">Find us in Aba</h2>
            <Button asChild variant="outline" size="pill-sm" className="border-input bg-card">
              <a href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer">
                <MapPin /> Open in Google Maps
              </a>
            </Button>
          </div>
          <div className="glass-card mt-6 rounded-[2rem] p-2.5">
            <iframe
              title="Map showing Kamso Beauty Salon, 13 Ezenwagbara Road, Aba"
              src={business.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[22rem] w-full rounded-[1.5rem] border-0 sm:h-[28rem]"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
