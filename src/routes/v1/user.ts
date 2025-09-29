import { Router } from "express"
import authenticate from "@/middleware/authenticate"
import authorize from "@/middleware/authorize"
import getUser from "@/controllers/v1/user/get_user"
import updateUser from "@/controllers/v1/user/update_user"
import deleteUser from "@/controllers/v1/user/delete_user"
import getAllUsers from "@/controllers/v1/user/get_users"
import getUserById from "@/controllers/v1/user/get_user_by_id"
import deleteUserById from "@/controllers/v1/user/delete_user_by_id"

const router = Router()

router.get('/me', authenticate, authorize(['admin', 'user']), getUser)
router.put('/me', authenticate, authorize(['admin', 'user']), updateUser)
router.delete('/me', authenticate, authorize(['admin', 'user']), deleteUser)
router.get('/all', authenticate, authorize(['admin']), getAllUsers)
router.get('/:userId', authenticate, authorize(['admin']), getUserById)
router.delete('/:userId', authenticate, authorize(['admin']), deleteUserById)

export default router