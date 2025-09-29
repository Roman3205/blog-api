import { logger } from "@/lib/winston"
import User from "@/models/user"
import type {Request, Response} from 'express'


const getUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const limit = parseInt(req.query.limit as string) || 20
        const offset = parseInt(req.query.offset as string) || 0

        if(limit > 50 || limit < 0 || offset < 0) {
            res.status(400).json({message: 'Query parametres invalid or limit greater than 50'})
            return
        }

        const total = await User.countDocuments()

        const users = await User.find().select('-__v').limit(limit).skip(offset)
    
        res.status(200).json({limit, offset, total, users})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during getting all users', error);
    }
}

export default getUsers