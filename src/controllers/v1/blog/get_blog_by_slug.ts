import User from "@/models/user"
import Blog from "@/models/blog"
import type {Request, Response} from 'express'

const getBlogBySlug = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.userId
        const slug = req.params.slug
        const user = await User.findById(userId).select('role')

        const blog = await Blog.findOne({slug}).select('-banner.publicId -__v').populate('author', '-createdAt -updatedAt -__v')

        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }

        if (user?.role === 'user' && blog.status === 'draft') {
            res.status(403).json({message: 'Access denied'})
        }
    
        res.status(200).json({blog})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default getBlogBySlug