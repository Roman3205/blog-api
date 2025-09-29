import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";
import { logger } from "@/lib/winston";
import config from "@/config";
import User from "@/models/user";
import Token from "@/models/token";
import type {Request, Response} from 'express'
import type { IUser } from "@/models/user";
import { IUserLoginSchema } from "@/lib/zod";
import bcrypt from 'bcrypt';


type UserData = Pick<IUser, 'email' | 'password'>

const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const {email, password} = req.body as UserData

        const validator = IUserLoginSchema.safeParse({email, password})
        if(!validator.success) {
            res.status(400).json({ message: 'Validation error', errors: validator.error });
            return;
        }

        const user = await User.findOne({email}).select('username email password role')
        
        if(!user) {
            res.status(404).json({ message: 'User not found' });
            return
        }

        const passwordMatch = await bcrypt.compare(password, user.password)
        if(!passwordMatch) {
            res.status(400).json({ message: 'Password is incorrect' });
            return
        }

        const accessToken = generateAccessToken(user._id)
        const refreshToken = generateRefreshToken(user._id)
    
        await Token.create({token: refreshToken, userId: user._id})
        logger.info(`Refresh token created for user: ${user._id}`)
    
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 3 * 24 * 60 * 60 * 1000 // 3 days
        })
    
        res.status(201).json({ user: user, message: 'User logged in successfully', accessToken });
        logger.info(`New user registered: ${user._id}`);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during user login', error);
    }
}

export default login