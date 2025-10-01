import authenticate from "@/middleware/authenticate";
import authorize from "@/middleware/authorize";
import { Router } from "express";
import createBlog from "@/controllers/v1/blog/create_blog";
import multer from 'multer'
import uploadBlogBanner from "@/middleware/uploadBlogBanner";
import validateBlog from '@/middleware/validateBlog'
import getAllBlogs from "@/controllers/v1/blog/get_blogs";
import getBlogBySlug from "@/controllers/v1/blog/get_blog_by_slug";
import updateBlog from "@/controllers/v1/blog/update_blog";
import deleteBlog from "@/controllers/v1/blog/delete_blog_by_id";

const router = Router()

const upload = multer()

router.post('/create', authenticate, authorize(['admin']), upload.single('banner_image'), validateBlog('post'), uploadBlogBanner('post'), createBlog)
router.get('/all', authenticate, authorize(['admin', 'user']), getAllBlogs)
router.get('/:slug', authenticate, authorize(['admin', 'user']), getBlogBySlug)
router.put('/:blogId', authenticate, authorize(['admin']), upload.single('banner_image'), validateBlog('put'), uploadBlogBanner('put'), updateBlog)
router.delete('/:blogId', authenticate, authorize(['admin']), deleteBlog)

export default router