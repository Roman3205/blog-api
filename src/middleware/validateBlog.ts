import type {Request, Response, NextFunction} from 'express'
import { IBlogCreateSchema } from '@/lib/zod';

const validateBlog = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {title, content, status} = req.body
        const validator = IBlogCreateSchema.safeParse({title, content, status})
        if(!validator.success) {
            res.status(400).json({ message: 'Validation error', errors: validator.error });
            return;
        }

        next()
    } catch(error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default validateBlog