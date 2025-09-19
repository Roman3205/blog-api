import {z} from 'zod'

export const IUserSchema = z.object({
    email: z.email({message: 'Invalid email address'}).max(50, {message: 'Email must be less than 50 characters'}),
    password: z.string().min(6, {message: 'Password must be at least 6 characters'}).max(100, {message: 'Password must be less than 100 characters'}),
    role: z.enum(['admin', 'user']),
})