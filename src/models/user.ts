import {Schema, model} from 'mongoose';
import bcrypt from 'bcrypt';

export interface IUser {
    username: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
    firstName?: string;
    lastName?: string;
    socialLinks?: {
        twitter?: string;
        facebook?: string;
        linkedin?: string;
        instagram?: string;
    };
}

const userSchema = new Schema<IUser>({
    username: {
        type: String,
        required: true,
        maxLength: 20,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        maxlength: 50
    },
    password: {
        type: String,
        select: false,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user',
        required: true
    },
    firstName: {
        type: String,
        maxLength: 20,
    },
    lastName: {
        type: String,
        maxLength: 20,
    },
    socialLinks: {
        twitter: { type: String, maxLength: 100 },
        facebook: { type: String, maxLength: 100 },
        linkedin: { type: String, maxLength: 100 },
        instagram: { type: String, maxLength: 100 },
    }
}, { timestamps: true })

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next()
        return
    }

    this.password = await bcrypt.hash(this.password, 10)
    next()
})

export default model<IUser>('User', userSchema)
