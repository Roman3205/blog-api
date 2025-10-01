import { Schema, model, Types } from "mongoose";

export interface IComment {
    blogId: Types.ObjectId;
    userId: Types.ObjectId;
    likesCount: number;
    content: string;
}

const commentSchema = new Schema<IComment>({
    blogId: {
        type: Schema.Types.ObjectId,
        ref: 'Blog',
        required: true
    },
    content: {
        type: String,
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    likesCount: {
        type: Number,
        default: 0
    }
}, {timestamps: true})

export default model<IComment>('comment', commentSchema)