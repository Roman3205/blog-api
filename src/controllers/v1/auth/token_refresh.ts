import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { logger } from "@/lib/winston";
import Token from "@/models/token";
import type { Request, Response } from "express";
import { generateAccessToken, verifyAccessToken, verifyRefreshToken } from "@/lib/jwt";
import { Types } from "mongoose";

const refreshToken = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken as string
    if (!refreshToken) {
        res.status(400).json({
            message: 'Token is required'
        })

        return
    }
    try {
        const tokenExists = await Token.exists({token: refreshToken})

        if (!tokenExists) {
            res.status(401).json({
                message: 'Invalid refresh token'
            })

            return
        }

        const jwtPayload = verifyRefreshToken(refreshToken) as {userId: Types.ObjectId}
        const accessToken = generateAccessToken(jwtPayload.userId)
        res.status(200).json({accessToken})
    } catch (error) {
        if (error instanceof TokenExpiredError) {
            res.status(401).json({
                message: 'Refresh token expired, please login again'
            })

            return
        }

        if (error instanceof JsonWebTokenError) {
            res.status(401).json({
                message: 'Invalid refresh of token'
            })

            return
        }
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during token refresh', error);
    }
}

export default refreshToken