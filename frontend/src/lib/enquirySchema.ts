import { z } from 'zod';

/** Short home-page enquiry: name, phone, and the care needed. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value.replace(/\D/g, '').length === 10,
      'Please enter a 10-digit mobile number.'
    ),
  careNeeded: z
    .string()
    .trim()
    .min(4, 'Please tell us briefly what kind of care is needed.')
    .max(2000, 'Please keep your message under 2000 characters.'),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
