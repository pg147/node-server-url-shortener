import { z } from 'zod'

export const signupValidationSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    password: z.string().min(6)
});

export const urlValidationSchema = z.object({
    url: z.url()
})

