import { z } from 'zod';

export const bookingFormSchema = z.object({
  family_name: z.string().trim().min(3, 'Please enter the primary family contact name.'),
  senior_name: z.string().trim().min(3, "Please enter the senior loved one's name."),
  senior_age: z
    .number({ message: 'Please enter the senior age.' })
    .int()
    .min(55, 'Senior care assessments are tailored for adults aged 55 and above.')
    .max(110, 'Please enter an age of 110 or below.'),
  phone: z
    .string()
    .trim()
    .refine((value) => value.replace(/\D/g, '').length === 10, 'Please enter a valid 10-digit mobile number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  program_id: z.string().min(1, 'Please choose a care program.'),
  zone_id: z.string().optional(),
  preferred_slot: z.string().optional(),
  mobility_level: z.string().optional(),
  care_notes: z.string().max(2000).optional(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

export const callbackFormSchema = z.object({
  phone: z
    .string()
    .trim()
    .refine((value) => value.replace(/\D/g, '').length === 10, 'Please enter a valid 10-digit mobile number.'),
  message: z.string().trim().min(4, 'Please mention briefly what care support you need.'),
});
