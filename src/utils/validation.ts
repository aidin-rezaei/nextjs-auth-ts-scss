import { z } from 'zod'

export const phoneSchema = z.string().regex(/^09\d{9}$/, 'شماره همراه باید 11 رقم و با 09 شروع شود')

export const loginSchema = z.object({
  phone: phoneSchema,
})

export type LoginSchema = z.infer<typeof loginSchema>