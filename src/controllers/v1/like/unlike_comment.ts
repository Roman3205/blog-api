import Comment from "@/models/comment";
import type { Request, Response } from "express";
import Like from "@/models/like";

const unlikeComment = async (req: Request, res: Response): Promise<void> => {
    try {
        const {commentId} = req.params
        const {userId} = req

        const comment = await Comment.findById(commentId).select('likesCount')
        
        if(!comment) {
            res.status(404).json({ message: 'Comment not found' });
            return
        }

        const existingLike = await Like.findOne({commentId, userId})
        if (!existingLike) {
            res.status(400).json({message: 'Like not found'})
            return
        }

        await Like.deleteOne({_id: existingLike.id})
        comment.likesCount--
        await comment.save()

        res.status(200).json({likesCount: comment.likesCount})
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error });
    }
}

export default unlikeComment