import Token from "@/models/token";
import type { Request, Response } from "express";

const logout = async (req: Request, res: Response): Promise<void> => {
    try {
        const {userId} = req
        const refreshToken = req.cookies.refreshToken as string

        if (refreshToken) {
            await Token.deleteOne({token: refreshToken})
        }

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV == 'production',
            sameSite: 'strict'
        })

        res.sendStatus(204)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default logout