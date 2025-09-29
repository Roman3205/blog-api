import { logger } from "@/lib/winston";
import Blog from "@/models/blog";
import type {Request, Response, NextFunction} from 'express'
import uploadToCloudinary from "@/lib/cloudinary";
import type { UploadApiErrorResponse } from "cloudinary";

const MAX_FILE_SIZE = 2 * 1024 * 1024

const uploadBlogBanner = (method: 'post' | 'put') => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            if (method === 'put' && !req.file) {
                next()
                return
            }

            if (!req.file) {
                res.status(400).json({message: 'Blog banner is required'})
                return
            }

            if (req.file.size > MAX_FILE_SIZE) {
                res.status(413).json({
                    message: 'File size must be less than 2MB'
                })
                return
            }

            const {blogId} = req.params
            const blog = await Blog.findById(blogId).select('banner.publicId')

            const data = await uploadToCloudinary(req.file.buffer,
                // blog?.banner.publicId.replace('blog-api/', '')
            )

            if (!data) {
                res.status(500).json({ message: 'Internal server error' });
            }

            const newBanner = {
                publicId: data?.public_id,
                url: data?.secure_url,
                width: data?.width,
                height: data?.height
            }

            req.body.banner = newBanner
            next()
        } catch(error: UploadApiErrorResponse | any) {
            res.status(error.http_code).json({ message: 'Internal server error' });
            logger.error('Error during user authorization', error);
        }
    }
}

export default uploadBlogBanner