import { z } from "zod";

/** Contact form rules, shared by the form and the server. Email, date and message are optional. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .max(255, "Email is too long.")
    .refine((v) => v === "" || z.email().safeParse(v).success, "Please enter a valid email address.")
    .optional(),
  service: z.string().trim().min(1, "Please choose a service.").max(100),
  preferredDate: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Please choose a valid date.")
    .optional(),
  message: z.string().trim().max(1000, "Message must be under 1000 characters.").optional(),
  /** Hidden field real visitors leave empty. */
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
