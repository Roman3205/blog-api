import { logger } from "@/lib/winston";
import config from "@/config";
import type { Request, Response } from "express";
import User from "@/models/user";
import type { IUser } from "@/models/user";
import Token from "@/models/token";
import { generateUsername } from "@/utils";
import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";
import { IUserRegistrationSchema } from "@/lib/zod";

type UserData = Pick<IUser, 'email' | 'role' | 'password'>;

const register = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password, role } = req.body as UserData;

        const validator = IUserRegistrationSchema.safeParse({email, password, role})
        if(!validator.success) {
            res.status(400).json({ message: 'Validation error', errors: validator.error });
            return;
        }

        if (role === 'admin' && !config.WHITELIST_ADMINS_MAIL.includes(email)) {
            res.status(403).json({ message: 'Registration as admin is not allowed' });
            return;
        }

        const exitstingUser = await User.exists({email})
        if (exitstingUser) {
            res.status(409).json({ message: 'User with this email already exists' });
            return;
        }

        const username = generateUsername();

        const newUser = new User({
            username,
            email,
            password,
            role
        })

        await newUser.save()

        const accessToken = generateAccessToken(newUser._id)
        const refreshToken = generateRefreshToken(newUser._id)

        await Token.create({token: refreshToken, userId: newUser._id})
        logger.info(`Refresh token created for user: ${newUser._id}`)

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 3 * 24 * 60 * 60 * 1000 // 3 days
        })

        res.status(201).json({ user: newUser, message: 'User registered successfully', accessToken });
        logger.info(`New user registered: ${newUser._id}`);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during user registration', error);
    }
};

export default register;