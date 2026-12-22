
import { z } from 'zod'

import { ORGANIZATION_TYPES } from '../../../constants/organization'
import { passwordSchema } from './passwordSchema'

export const organizationRegisterSchema = z
    .object({
        organizationName: z
            .string()
            .trim()
            .min(2, 'Organization name must contain at least 2 characters')
            .max(150, 'Organization name is too long'),

        organizationType: z.enum([
            ORGANIZATION_TYPES.COMPANY,
            ORGANIZATION_TYPES.EDUCATIONAL_INSTITUTION,
        ], {
            error: 'Please select an organization type',
        }),

        organizationEmail: z
            .string()
            .trim()
            .email('Please enter a valid organization email'),

        fullName: z
            .string()
            .trim()
            .min(2, 'Full name must contain at least 2 characters')
            .max(100, 'Full name is too long'),

        email: z
            .string()
            .trim()
            .email('Please enter a valid email address'),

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
