import { z } from 'zod';

export const clientSchema = z.object({
    name: z.string()
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters')
        .trim(),
    email: z.string()
        .email('Invalid email address')
        .optional()
        .or(z.literal('')),
    phone: z.string()
        .min(10, 'Phone number must be at least 10 digits')
        .optional()
        .or(z.literal('')),
    status: z.enum(['lead', 'active', 'inactive', 'closed'], {
        invalid_type_error: 'Please select a valid status',
        required_error: 'Please select a status',
    }),
});

export type ClientFormData = z.infer<typeof clientSchema>;
