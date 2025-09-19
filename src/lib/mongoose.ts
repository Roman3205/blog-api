import mongoose from "mongoose";
import config from "@/config";
import type { ConnectOptions } from "mongoose";
import { logger } from "@/lib/winston";

const mongooseOptions: ConnectOptions = {
    dbName: 'blog-db',
}

export const connectDb = async (): Promise<void> => {
    if (!config.MONGO_URI) throw new Error('MONGO_URI is not defined')
    try {
        await mongoose.connect(config.MONGO_URI, mongooseOptions)
        logger.info('Connected to MongoDB')
    } catch (error) {
        logger.error('Failed to connect to MongoDB', error)
        if (process.env.NODE_ENV === 'production') process.exit(1)
    }
}

export const disconnectDb = async (): Promise<void> => {
    try {
        await mongoose.disconnect()
        logger.info('Disconnected from MongoDB')
    } catch (error) {
        logger.error('Failed to disconnect from MongoDB', error)
    }
}