import Blog from "@/models/blog";
import type { Request, Response } from "express";
import Comment from "@/models/comment";
import type {IComment} from '@/models/comment'
import DOMPurify from "dompurify";
import { JSDOM } from 'jsdom';
import { ICommentCreateSchema } from "@/lib/zod";

const window = new JSDOM('').window
const purify = DOMPurify(window)

type CommentData = Pick<IComment, 'content'>

const commentBlog = async (req: Request, res: Response): Promise<void> => {
    try {
        const {content} = req.body as CommentData
        const {blogId} = req.params
        const {userId} = req

        const validator = ICommentCreateSchema.safeParse({content})
        if(!validator.success) {
            res.status(400).json({ message: 'Validation error', errors: validator.error });
            return;
        }

        const blog = await Blog.findById(blogId).select('_id commentsCount')
        
        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }

        const cleanContent = purify.sanitize(validator.data.content)
        const newComment = await Comment.create({
            blogId,
            content: cleanContent,
            userId,
        })

        blog.commentsCount++
        await blog.save()

        res.status(201).json({comment: newComment})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default commentBlog