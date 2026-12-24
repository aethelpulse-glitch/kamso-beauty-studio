import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { messages, whatsappLink } from "@/content/site";

import { WhatsAppIcon } from "./icons";

type Props = {
  children: ReactNode;
  message?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  icon?: boolean;
};

/** Opens WhatsApp with a pre-filled message to the salon. */
export function WhatsAppButton({
  children,
  message = messages.booking,
  variant = "whatsapp",
  size = "pill",
  className,
  icon = true,
}: Props) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        {icon ? <WhatsAppIcon /> : null}
        {children}
      </a>
    </Button>
  );
}
