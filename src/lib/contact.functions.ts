import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const id = crypto.randomUUID();
    const email = data.email ? data.email : null;
    const preferredDate = data.preferredDate ? data.preferredDate : null;
    const message = data.message ? data.message : null;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      phone: data.phone,
      email,
      service: data.service,
      preferred_date: preferredDate,
      message,
    });
    if (error) {
      console.error("contact submission failed", error.message);
      return { ok: false };
    }
    if (data.website) return { ok: true }; // filled by a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const text = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${email ?? "not given"}`,
      `Service: ${data.service}`,
      `Preferred date: ${preferredDate ?? "not given"}`,
      "",
      message ?? "(no additional message)",
    ].join("\n");
    const result = await notifyOwner(
      {
        subject: "New contact form message – Kamso Beauty Salon",
        text,
        ...(email ? { replyTo: email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
