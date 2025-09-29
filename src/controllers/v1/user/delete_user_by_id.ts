import { logger } from "@/lib/winston";
import User from "@/models/user";
import type {Request, Response} from 'express'

const deleteUserById = async (req: Request, res: Response): Promise<void> => {
    try {
        await User.deleteOne({_id: req.params.userId})
        
        logger.info('User deleted successfully')
        res.sendStatus(204)
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
        logger.error('Error during deleting user', error);
    }
}

export default deleteUserById