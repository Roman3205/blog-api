export const generateUsername = ():string => {
    const randomChars = Math.random().toString(36).slice(2)
    return `user_${randomChars}`
}