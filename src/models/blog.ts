import { generateSlug } from '@/utils';
import {Schema, model, Types} from 'mongoose'

export interface IBlog {
    title: string;
    slug: string;
    content: string;
    banner: {
        publicId: string;
        url: string;
        width: number;
        height: number
    };
    author: Types.ObjectId;
    viewsCount: number;
    likesCount: number;
    commentsCount: number;
    status: 'draft' | 'published'
}

const blogSchema = new Schema({
    title: {
        type: String,
        required: true,
        maxLength: 180
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    content: {
        type: String,
        required: true
    },
    banner: {
        publicId: {
            type: String,
            required: true
        },
        url: {
            type: String,
            required: true
        },
        width: {
            type: String,
            required: true
        },
        height: {
            type: String,
            required: true
        }
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    viewsCount: {
            type: Number,
        default: 0
    },
    likesCount: {
        type: Number,
        default: 0
    },
    commentsCount: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: {
            values: ['draft', 'published']
        }
    }
},
{
    timestamps: {
        createdAt: 'publishedAt'
    }
})

blogSchema.pre('validate', function (next) {
    if (this.title && !this.slug) {
        this.slug = generateSlug(this.title)
    }

    next()
})

export default model<IBlog>('Blog', blogSchema)