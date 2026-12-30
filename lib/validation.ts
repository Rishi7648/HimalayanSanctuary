import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  country: z.string().trim().min(2, "Please enter your country").max(60),
  tripSlug: z.string().max(120).optional().or(z.literal("")),
  preferredDate: z
    .string()
    .optional()
    .refine((v) => !v || !Number.isNaN(Date.parse(v)), "Please enter a valid date"),
  travelers: z.coerce.number().int().min(1).max(50),
  message: z.string().trim().min(10, "Please tell us a little about your trip").max(2000),
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export type FieldErrors = Record<string, string[] | undefined>;

export function validateInquiry(data: unknown) {
  const parsed = inquirySchema.safeParse(data);
  if (!parsed.success) {
    return { success: false as const, errors: parsed.error.flatten().fieldErrors as FieldErrors };
  }
  return { success: true as const, data: parsed.data };
}

export const jsonError = (message: string, status = 400, errors?: FieldErrors) =>
  new Response(JSON.stringify({ error: message, ...(errors ? { errors } : {}) }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
