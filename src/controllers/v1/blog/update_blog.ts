import DOMPurify from "dompurify";
import {JSDOM} from "jsdom";
import type {Request, Response} from 'express'
import Blog from "@/models/blog";
import User from "@/models/user";
import type { IBlog } from "@/models/blog";

type BlogData = Partial<Pick<IBlog, 'title' | 'content' | 'banner' | 'status'>>

const window = new JSDOM('').window
const purify = DOMPurify(window)

const updateBlog = async (req: Request, res: Response): Promise<void> => {
    try {
        const body = req.body as BlogData
        const {userId} = req
        const {blogId} = req.params
        if (body.content) {
            body.content = purify.sanitize(body.content)
        }

        const user = await User.findById(userId).select('role')
        const blog = await Blog.findById(blogId).select("-__v")

        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }

        if (blog.author !== userId && user?.role !== 'admin') {
            res.status(403).json({message: 'Access denied'})
            return
        }

        let newBlog = await Blog.findOneAndUpdate({_id: blogId}, {...body}, {new: true}).select('-__v')

        res.status(200).json({
            blog: newBlog
        })
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default updateBlog