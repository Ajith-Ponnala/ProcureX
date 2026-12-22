
import { z } from 'zod'
import { passwordSchema } from './passwordSchema'

export const acceptInvitationSchema = z
    .object({
        fullName: z
            .string()
            .trim()
            .min(2, 'Full name must contain at least 2 characters')
            .max(100, 'Full name is too long'),

        password: passwordSchema,

        confirmPassword: z
            .string()
            .min(1, 'Please confirm your password'),
    })
    .refine(
        data => data.password === data.confirmPassword,
        {
            message: 'Passwords do not match',
            path: ['confirmPassword'],
        }
    )
