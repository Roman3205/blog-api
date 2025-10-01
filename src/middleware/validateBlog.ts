import type {Request, Response, NextFunction} from 'express'
import { IBlogCreateSchema } from '@/lib/zod';

const validateBlog = (method: 'post'|'put') => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const {title, content, status} = req.body
            let validator;
            if (method === 'put') {
                validator = IBlogCreateSchema.partial().safeParse({title, content, status})
            } else if (method === 'post') {
                validator = IBlogCreateSchema.safeParse({title, content, status})
            }

            if(!validator || !validator.success) {
                res.status(400).json({ message: 'Validation error', errors: validator?.error });
                return;
            }

            req.body = validator.data

            next()
        } catch(error) {
            res.status(500).json({ message: 'Internal server error', error });
        }
    }
}

export default validateBlog