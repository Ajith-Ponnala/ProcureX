import { z } from 'zod'

export const phoneSchema = z
    .string()
    .trim()
    .transform(value => value.replace(/[\s-]/g, ''))
    .pipe(
        z.string().regex(
            /^(?:\+91)?[6-9]\d{9}$/,
            'Enter a valid Indian mobile number'
        )
    )

export const gstinSchema = z
    .string()
    .trim()
    .toUpperCase()
    .refine(
        value =>
            value === '' ||
            /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value),
        {
            message: 'Enter a valid GSTIN format',
        }
    )