import User from "@/models/user";
import type {Request, Response} from 'express'
import { IUserSchema } from "@/lib/zod";

const updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const {userId} = req
        const body = req.body

        const validator = IUserSchema.partial().safeParse(body)

        if(!validator.success) {
            res.status(400).json({ message: 'Validation error', errors: validator.error });
            return;
        }

        let user = await User.findOneAndUpdate({_id: userId}, {...validator.data}, {new: true}).select('-__v')

        if(!user) {
            res.status(404).json({message: 'User not found'})
            return
        }
        
        res.status(200).json({
            user
        })
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default updateUser