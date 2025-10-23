import { H3Event, readBody } from 'h3'
import { z } from 'zod'

const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(8, 'Password must be atleast 8 characters long'),
})
export default defineEventHandler(async (event: H3Event) => {
    const { email, password } = await readValidatedBody(event, loginSchema.parse)

    const [ userResult ] = await user.existingUserByEmail(email);

    if (!userResult) {
        return createError({
            statusCode: 400,
            statusMessage: 'Please check your email and password.',
        })
    }

    const isPasswordValid = await verifyPassword(userResult?.password || '', password)

    if (!isPasswordValid) {
        return createError({
            statusCode: 400,
            statusMessage: 'Please check your email and password.',
        })
    }


    const { password: _, ...safeUser } = userResult

    await setUserSession(event, {
        user: safeUser,
        loggedInAt: new Date(),
    })
    
    return await getUserSession(event)
})
