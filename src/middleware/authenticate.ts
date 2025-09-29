import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { verifyAccessToken } from "@/lib/jwt";
import { logger } from "@/lib/winston";
import type {Request, Response, NextFunction} from 'express'
import type { Types } from "mongoose";

const authenticate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const authHeader = req.headers.authorization
        if(!authHeader?.startsWith('Bearer')) {
            res.status(401).json({message: 'Access denied, no token provided'})
            return
        }

        const [_, token] = authHeader.split(' ')

        const jwtPayload = verifyAccessToken(token) as {userId: Types.ObjectId}
        req.userId = jwtPayload.userId

        return next()
    } catch (error) {
        if (error instanceof TokenExpiredError) {
            res.status(401).json({message: 'Access token expired'})
            return
        }

        if (error instanceof JsonWebTokenError) {
            res.status(401).json({
                message: 'Access token invalid'
            })

            return
        }

        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during user authentication', error);
    }
}

export default authenticate