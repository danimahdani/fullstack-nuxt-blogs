import { db } from '../database/index'
import { NewUser, User, users } from '../database/schema'
import { eq } from 'drizzle-orm'

export const userRegister = async (user: NewUser) => {
    const newUser = await db
        .insert(users)
        .values(user)
        .returning()
      
    return newUser
}

export const existingUserByEmail = async (email: string | null): Promise<[User | null]> => {
     const [ existingUser ] = await db
            .select()
            .from(users)
            .where(eq(users.email, email!.toLowerCase()))
            .limit(1)

    return [existingUser || null];
}


export default {
    userRegister,
    existingUserByEmail,
}