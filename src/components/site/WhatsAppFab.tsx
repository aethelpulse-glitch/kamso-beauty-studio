import { messages, whatsappLink } from "@/content/site";

import { WhatsAppIcon } from "./icons";

/** Floating WhatsApp booking button, shown on every page. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(messages.booking)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book an appointment on WhatsApp"
      data-testid="whatsapp-fab"
      className="fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-2.5 rounded-full bg-whatsapp px-4 font-semibold text-whatsapp-foreground shadow-[0_14px_30px_-10px_var(--whatsapp)] ring-2 ring-white/70 transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden sm:inline">Book on WhatsApp</span>
    </a>
  );
}
