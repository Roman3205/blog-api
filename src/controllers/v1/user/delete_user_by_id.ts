import User from "@/models/user";
import type {Request, Response} from 'express'
import Blog from "@/models/blog";
import { v2 as cloudinary } from "cloudinary";

const deleteUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const {userId} = req.params
        const blogs = await Blog.find({author: userId}).select('banner.publicId')
        const publicIds = blogs.map(({banner}) => banner.publicId)
                
        await cloudinary.api.delete_resources(publicIds)
                
        await Blog.deleteMany({author: userId})

        await User.deleteOne({_id: userId})
        
        res.sendStatus(204)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default deleteUserById