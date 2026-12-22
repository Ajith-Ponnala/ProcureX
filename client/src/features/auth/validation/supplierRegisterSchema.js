
import { z } from 'zod'

import { SUPPLIER_CATEGORIES } from '../../../constants/supplier'
import { passwordSchema } from './passwordSchema'
import { phoneSchema, gstinSchema } from './businessSchema'

export const supplierRegisterSchema = z
    .object({
        businessName: z
            .string()
            .trim()
            .min(2, 'Business name must contain at least 2 characters')
            .max(150, 'Business name is too long'),

        category: z.enum(
            SUPPLIER_CATEGORIES,
            {
                error: 'Please select a business category',
            }
        ),

        businessEmail: z
            .string()
            .trim()
            .email('Please enter a valid business email'),

        businessPhone: phoneSchema,

        gstin: gstinSchema,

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
