import { describe, expect, it } from "vitest";

import { messages, whatsappLink } from "@/content/site";
import { contactSchema } from "@/lib/contact";

const valid = { name: "Ada Obi", phone: "+234 810 829 2577", service: "Knotless Braids" };

describe("contact form rules", () => {
  it("accepts name, phone and service with email, date and message left empty", () => {
    expect(contactSchema.safeParse({ ...valid, email: "", preferredDate: "", message: "" }).success).toBe(true);
  });

  it("requires a name, a phone number and a service", () => {
    expect(contactSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, service: "" }).success).toBe(false);
  });

  it("rejects an email that is filled in but not valid", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "ada@example.com" }).success).toBe(true);
  });
});

describe("WhatsApp booking link", () => {
  it("opens the salon's number with the pre-filled booking message", () => {
    const url = new URL(whatsappLink(messages.booking));
    expect(url.origin + url.pathname).toBe("https://wa.me/2348108292577");
    expect(url.searchParams.get("text")).toBe(
      "Hello Kamso Beauty Salon, I would like to make an appointment. Please tell me your available dates and prices.",
    );
  });
});
