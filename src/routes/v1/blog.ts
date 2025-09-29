import authenticate from "@/middleware/authenticate";
import authorize from "@/middleware/authorize";
import { Router } from "express";
import createBlog from "@/controllers/v1/blog/create_blog";
import multer from 'multer'
import uploadBlogBanner from "@/middleware/uploadBlogBanner";
import validateBlog from '@/middleware/validateBlog'
import getAllBlogs from "@/controllers/v1/blog/get_blogs";

const router = Router()

const upload = multer()

router.post('/create', authenticate, authorize(['admin', 'user']), upload.single('banner_image'), validateBlog, uploadBlogBanner('post'), createBlog)
router.get('/all', authenticate, authorize(['admin', 'user']), getAllBlogs)


export default router