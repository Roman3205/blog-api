import Blog from "@/models/blog";
import type { Request, Response } from "express";
import Comment from "@/models/comment";
import type {IComment} from '@/models/comment'

const getBlogComments = async (req: Request, res: Response): Promise<void> => {
    try {
        const {blogId} = req.params

        const blog = await Blog.findById(blogId)
        
        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }

        const comments = await Comment.find({blogId}).sort({createdAt: -1})

        res.status(200).json({comments})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default getBlogComments