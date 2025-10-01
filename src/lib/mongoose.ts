import mongoose from "mongoose";
import config from "@/config";
import type { ConnectOptions } from "mongoose";

const mongooseOptions: ConnectOptions = {
    dbName: 'blog-db',
}

export const connectDb = async (): Promise<void> => {
    if (!config.MONGO_URI) throw new Error('MONGO_URI is not defined')
    try {
        await mongoose.connect(config.MONGO_URI, mongooseOptions)
        console.log('Connected to MongoDB')
    } catch (error) {
        console.log('Failed to connect to MongoDB', error)
        if (process.env.NODE_ENV === 'production') process.exit(1)
    }
}

export const disconnectDb = async (): Promise<void> => {
    try {
        await mongoose.disconnect()
        console.log('Disconnected from MongoDB')
    } catch (error) {
        console.log('Failed to disconnect from MongoDB', error)
    }
}