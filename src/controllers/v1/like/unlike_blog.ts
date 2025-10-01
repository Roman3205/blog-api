import Blog from "@/models/blog";
import type { Request, Response } from "express";
import Like from "@/models/like";

const unlikeBlog = async (req: Request, res: Response): Promise<void> => {
    try {
        const {blogId} = req.params
        const {userId} = req

        const blog = await Blog.findById(blogId).select('likesCount')
        
        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }

        const existingLike = await Like.findOne({blogId, userId})
        if (!existingLike) {
            res.status(400).json({message: 'Like not found'})
            return
        }

        await Like.deleteOne({_id: existingLike.id})
        blog.likesCount--
        await blog.save()

        res.status(200).json({likesCount: blog.likesCount})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default unlikeBlog