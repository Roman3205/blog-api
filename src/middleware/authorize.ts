import {logger} from '@/lib/winston'
import User from '@/models/user'
import type {Request,Response,NextFunction} from 'express'

export type AuthRole = 'admin' | 'user'

const authorize = (roles: AuthRole[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const {userId} = req
        
        try {
            const user = await User.findById(userId).select('role')

            if (!user) {
                res.status(404).json({message: 'User not found'})
                return
            }

            if (!roles.includes(user.role)) {
                res.status(403).json({
                    message: "Access denied, insufficient permissions"
                })

                return
            }

            return next()
        } catch (error) {
            res.status(500).json({ message: 'Internal server error' });
            logger.error('Error during user authorization', error);
        }
    }
}

export default authorize