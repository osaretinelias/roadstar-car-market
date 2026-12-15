import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name").max(100),
  email: z.email("Please enter a valid email address").max(255),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(1, "Please write a short message").max(2000),
  carSlug: z.string().max(120).optional(),
  // Hidden field a person leaves empty; bots tend to fill it.
  trap: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
