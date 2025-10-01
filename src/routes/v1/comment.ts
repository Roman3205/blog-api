import { Router } from "express";
import authenticate from "@/middleware/authenticate";
import authorize from "@/middleware/authorize";
import commentBlog from "@/controllers/v1/comment/comment_blog";
import getBlogComments from "@/controllers/v1/comment/get_blog_comments";
import deleteComment from "@/controllers/v1/comment/delete_comment";

const router = Router()

router.post('/blog/:blogId', authenticate, authorize(['admin', 'user']), commentBlog)
router.get('/blog/:blogId', authenticate, authorize(['admin', 'user']), getBlogComments)
router.delete('/:commentId', authenticate, authorize(['admin', 'user']), deleteComment)

export default router