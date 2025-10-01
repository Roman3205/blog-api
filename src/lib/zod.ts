import {z} from 'zod'

export const IUserLoginSchema = z.object({
    email: z.email({message: 'Invalid email address'}).max(50, {message: 'Email must be less than 50 characters'}),
})

export const IUserRegistrationSchema = z.object({
    ...IUserLoginSchema.shape,
    password: z.string().min(8, {message: 'Password must be at least 8 characters'}).max(100, {message: 'Password must be less than 100 characters'}),
    role: z.enum(['admin', 'user']),
})

export const IUserSchema = z.object({
    password: z.string().min(8, {message: 'Password must be at least 8 characters'}).max(100, {message: 'Password must be less than 100 characters'}),
    username: z.string().min(4).max(20),
    first_name: z.string().min(4).max(20),
    last_name: z.string().min(4).max(20),
    socialLinks: z.object({
        twitter: z.url().optional(),
        facebook: z.url().optional(),
        linkedin: z.url().optional(),
        instagram: z.url().optional(),
    })
})

export const IBlogCreateSchema = z.object({
    title: z.string().max(180),
    content: z.string().max(1000),
    status: z.literal(['draft', 'published']).optional()
})

export const ICommentCreateSchema = z.object({
    content: z.string().max(1000)
})