import { logger } from "@/lib/winston"
import User from "@/models/user"
import Blog from "@/models/blog"
import type {Request, Response} from 'express'

interface QueryType {
    status?: 'draft' | 'published'
}

const getBlogs = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.userId
        const limit = parseInt(req.query.limit as string) || 20
        const offset = parseInt(req.query.offset as string) || 0

        if(limit > 50 || limit < 0 || offset < 0) {
            res.status(400).json({message: 'Query parametres invalid or limit greater than 50'})
            return
        }

        const total = await Blog.countDocuments()

        const user = await User.findById(userId).select('role')
        const query: QueryType = {}
        if(user?.role == 'admin') {
            query.status = 'published'
        }

        const blogs = await Blog.find(query).populate('author', '-createdAt -updatedAt -__v').select('-banner.publicId -__v').limit(limit).skip(offset).sort({createdAt: -1})
    
        res.status(200).json({limit, offset, total, blogs})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during getting all blogs', error);
    }
}

export default getBlogs