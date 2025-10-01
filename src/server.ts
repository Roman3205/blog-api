import express from 'express';
import config from '@/config'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import compression from 'compression';
import helmet from 'helmet';
import type { CorsOptions } from 'cors';
import limiter from '@/lib/express_rate_limit';
import Routes from '@/routes/v1';
import { connectDb, disconnectDb } from '@/lib/mongoose';

const app = express();

const corsOptions: CorsOptions = {
    origin(origin, callback) {
        if (config.WHITELIST_ORIGINS.includes(origin) || !origin) callback(null, true)
        else callback(new Error('Not allowed by CORS'), false)
    }
}

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors(corsOptions))
app.use(cookieParser());
app.use(compression({
    threshold: 1024
}))
app.use(helmet())
app.use(limiter);

(async () => {
    try {
        await connectDb()
        app.use('/api/v1', Routes)

        app.listen(config.PORT, () => {
            console.log(`Server is running on http://localhost:${config.PORT}`);
        })
    } catch (error) {
        console.log('Failed to start a server', error) 

        if (process.env.NODE_ENV === 'production') process.exit(1)
    }
})()

const handleServerShutdown = async () => {
    try {
        await disconnectDb()
        process.exit(0)
    } catch (error) {
        console.log('Error during server shutdown', error)
    }
}

process.on('SIGTERM', handleServerShutdown)
process.on('SIGINT', handleServerShutdown)