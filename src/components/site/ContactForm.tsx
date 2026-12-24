import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, CircleAlert, Loader2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { business, contactServiceOptions } from "@/content/site";
import { contactSchema } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";

type Fields = "name" | "phone" | "email" | "service" | "preferredDate" | "message";
const empty = { name: "", phone: "", email: "", service: "", preferredDate: "", message: "", website: "" };

const field = "h-12 rounded-xl border-input bg-card px-4 text-base md:text-base";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [today, setToday] = useState<string>();
  const submit = useServerFn(submitContact);

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) {
        setStatus("sent");
        setValues(empty);
      } else {
        setStatus("failed");
      }
    },
    onError: () => setStatus("failed"),
  });

  const set = (key: keyof typeof empty) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    setStatus("idle");
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Fields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key !== "website" && !next[key as Fields]) {
          next[key as Fields] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  if (status === "sent") {
    return (
      <div role="status" className="glass-card rounded-[2rem] p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto size-14 text-whatsapp" aria-hidden />
        <h2 className="mt-5 text-3xl text-foreground sm:text-4xl">Thank you, your message has been sent.</h2>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted-foreground">
          We have received your request and will get back to you on the phone number you provided.
        </p>
        <Button size="pill" className="mt-8" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const err = (key: Fields) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-sm font-semibold text-destructive">
        {errors[key]}
      </p>
    ) : null;
  const aria = (key: Fields) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `${key}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="glass-card rounded-[2rem] p-6 sm:p-9" aria-label="Contact form">
      <h2 className="text-3xl text-foreground sm:text-4xl">Send us a message</h2>
      <p className="mt-2 text-base text-muted-foreground">
        Fill in the form and we will contact you. Fields marked * are required.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name" className="text-base font-semibold">Your name *</Label>
          <Input id="name" name="name" autoComplete="name" value={values.name} onChange={(e) => set("name")(e.target.value)} className={`mt-2 ${field}`} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <Label htmlFor="phone" className="text-base font-semibold">Phone number *</Label>
          <Input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0810 829 2577" value={values.phone} onChange={(e) => set("phone")(e.target.value)} className={`mt-2 ${field}`} {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <Label htmlFor="email" className="text-base font-semibold">Email address (optional)</Label>
          <Input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email")(e.target.value)} className={`mt-2 ${field}`} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <Label htmlFor="service" className="text-base font-semibold">Service required *</Label>
          <Select value={values.service} onValueChange={set("service")}>
            <SelectTrigger id="service" className={`mt-2 w-full ${field}`} {...aria("service")}>
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent className="max-h-72 rounded-xl">
              {contactServiceOptions.map((s) => (
                <SelectItem key={s} value={s} className="py-2.5 text-base">
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {err("service")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="preferredDate" className="text-base font-semibold">Preferred appointment date</Label>
          <Input id="preferredDate" name="preferredDate" type="date" min={today} value={values.preferredDate} onChange={(e) => set("preferredDate")(e.target.value)} className={`mt-2 sm:max-w-xs ${field}`} {...aria("preferredDate")} />
          {err("preferredDate")}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message" className="text-base font-semibold">Additional message</Label>
          <Textarea id="message" name="message" rows={4} maxLength={1000} value={values.message} onChange={(e) => set("message")(e.target.value)} className="mt-2 rounded-xl border-input bg-card px-4 py-3 text-base md:text-base" {...aria("message")} />
          {err("message")}
        </div>
        {/* Hidden from people; only automated senders fill it in. */}
        <div className="hidden" aria-hidden>
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website")(e.target.value)} />
        </div>
      </div>

      {status === "failed" ? (
        <p role="alert" className="mt-6 flex gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-base font-semibold text-destructive">
          <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
          <span>
            Sorry, your message could not be sent. Please try again, or call us on {business.phoneDisplay}.
          </span>
        </p>
      ) : null}

      <Button type="submit" size="pill" disabled={mutation.isPending} className="mt-7 w-full sm:w-auto">
        {mutation.isPending ? (
          <>
            <Loader2 className="animate-spin" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
