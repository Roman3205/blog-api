import { Router } from "express";
import register from "@/controllers/v1/auth/register";
import login from "@/controllers/v1/auth/login";
import tokenRefresh from "@/controllers/v1/auth/token_refresh"
import logout from "@/controllers/v1/auth/logout";
import authenticate from "@/middleware/authenticate";

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.post('/token-refresh', tokenRefresh)
router.post('/logout', authenticate, logout)

export default router