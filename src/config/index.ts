import dotenv from 'dotenv';
dotenv.config()
const config = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI || '',
    WHITELIST_ORIGINS: [process.env.URL],
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET!,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
    WHITELIST_ADMINS_MAIL: [
        'garbromannik@gmail.com'
    ]
}

export default config