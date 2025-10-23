import { H3Event, readBody } from 'h3'
import { z } from 'zod'
import { User } from '~~/server/database/schema'


const registerSchema = z.object({
    email: z.email(),
    name: z.string().min(1, 'Name is Required'),
    password: z.string().min(8, 'Password must be atleast 8 characters long')
})

export default defineEventHandler(async (event: H3Event) => {
    try {
        // Clear the current user session just in case
        await clearUserSession(event)

        // get email, password, name from the post body
        // for a more robust solution you could use zod to validate the body
        // const body = await readBody(event)
        const body = await readValidatedBody(event, registerSchema.parse)
        
        const { email, password } = body

        // check if email already exists in storage
        // and return an error if it does
        const [ existingUser ] = await user.existingUserByEmail(email)
        
        if (existingUser) {
            return createError({
                statusCode: 400,
                statusMessage: 'User already exists',
            })
        }
        const hashedPassword = await hashPassword(password)

        const [newUser] = await user.userRegister({...body, password: hashedPassword})

        // finally set the userSession cookie with the new user data
        // so that the user is logged in after registration

        const { password: _, ...safeUser } = newUser

        await setUserSession(event, {
            user: safeUser,
            loggedInAt: new Date(),
        })

        return {success: true};
    } catch (error: any) {

        if (error.statusCode) {
            throw error
        }

        throw createError({
            statusCode: 500,
            message: 'There was an error during registration',
        })
    }
})
