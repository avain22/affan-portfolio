import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "nameMin")
    .max(100, "nameMin"),
  email: z
    .string()
    .trim()
    .email("emailInvalid")
    .max(160, "emailInvalid"),
  subject: z
    .string()
    .trim()
    .min(3, "subjectMin")
    .max(140, "subjectMin"),
  message: z
    .string()
    .trim()
    .min(15, "messageMin")
    .max(3000, "messageMin"),
  // Honeypot anti-spam field — real users leave this empty
  website: z.string().max(0).optional(),
  // Timestamp check to deter instant automated bot submissions
  startedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
