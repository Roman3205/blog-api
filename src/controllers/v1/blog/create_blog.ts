import DOMPurify from "dompurify";
import {JSDOM} from "jsdom";
import { logger } from "@/lib/winston";
import type {Request, Response} from 'express'
import Blog from "@/models/blog";
import type { IBlog } from "@/models/blog";

type BlogData = Pick<IBlog, 'title' | 'content' | 'banner' | 'status'>

const window = new JSDOM('').window
const purify = DOMPurify(window)

const createBlog = async (req: Request, res: Response): Promise<void> => {
    try {
        const {title, content, banner, status} = req.body as BlogData
        const {userId} = req

        const cleanContent = purify.sanitize(content)

        const newBlog = await Blog.create({
            title,
            content: cleanContent,
            banner,
            status,
            author: userId
        })

        res.status(201).json({
            blog: newBlog
        })
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during user logout', error);
    }
}

export default createBlog