import { logger } from "@/lib/winston";
import User from "@/models/user";
import type {Request, Response } from 'express'

const getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.params.userId).select('-__v')

        if(!user) {
            res.status(404).json({ message: 'User not found' });
            return
        }

        res.status(200).json({user})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during getting user by id', error);
    }
}

export default getUserById