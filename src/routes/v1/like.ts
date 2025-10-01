import { Router } from "express";
import authenticate from "@/middleware/authenticate";
import authorize from "@/middleware/authorize";
import unlikeBlog from "@/controllers/v1/like/unlike_blog";
import likeBlog from "@/controllers/v1/like/like_blog";
import likeComment from "@/controllers/v1/like/like_comment";
import unlikeComment from "@/controllers/v1/like/unlike_comment";

const router = Router()

router.post('/blog/:blogId', authenticate, authorize(['admin', 'user']), likeBlog)
router.delete('/blog/:blogId', authenticate, authorize(['admin', 'user']), unlikeBlog)
router.post('/comment/:blogId', authenticate, authorize(['admin', 'user']), likeComment)
router.delete('/comment/:blogId', authenticate, authorize(['admin', 'user']), unlikeComment)

export default router