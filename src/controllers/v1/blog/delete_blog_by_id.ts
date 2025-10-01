import {v2 as cloudinary} from 'cloudinary'
import type {Request, Response} from 'express'
import Blog from "@/models/blog";
import User from '@/models/user';

const deleteBlog = async (req: Request, res: Response): Promise<void> => {
    try {
        const {userId} = req
        const {blogId} = req.params
        
        const user = await User.findById(userId).select('role')
        const blog = await Blog.findById(blogId).select('author banner.publicId')

        if(!blog) {
            res.status(404).json({ message: 'Blog not found' });
            return
        }

        if(blog.author !== userId && user?.role !== 'admin') {
            res.status(403).json({message: 'Access denied'})
            return
        }

        await cloudinary.uploader.destroy(blog.banner.publicId)
        await Blog.deleteOne({_id: blogId, author: userId})
    
        res.sendStatus(200)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default deleteBlog