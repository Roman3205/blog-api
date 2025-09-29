export const generateUsername = ():string => {
    const randomChars = Math.random().toString(36).slice(2)
    return `user_${randomChars}`
}

export const generateSlug = (title: string): string => {
    const slug = title.toLowerCase().trim().replace(/[^a-z0-9]\s-/g, '').replace(/\s+/g, '-').replace(/-+/g, '-')
    const randomChars = Math.random().toString(36).slice(2)
    const uniqueSlug = `${slug}-${randomChars}`
    return uniqueSlug
}