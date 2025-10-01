import type { Request, Response } from "express";
import Comment from "@/models/comment";
import User from "@/models/user";
import Blog from "@/models/blog";

const deleteComment = async (req: Request, res: Response): Promise<void> => {
    try {
        const {commentId} = req.params
        const {userId} = req
        
        const user = await User.findById(userId).select('role')
        const comment = await Comment.findById(commentId).select('userId blogId')

        if(!comment) {
            res.status(404).json({ message: 'Comment not found' });
            return
        }
        const blog = await Blog.findById(comment.blogId).select('commentsCount')
        
        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }
        
        if (comment.userId !== userId && user?.role !== 'admin') {
            res.status(403).json({message: "Access denied"})
            return
        }
        
        await Comment.deleteOne({_id: commentId})
        blog.commentsCount--;
        await blog.save()

        res.sendStatus(200)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default deleteComment