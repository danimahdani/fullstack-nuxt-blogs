import { NewPost } from "~~/server/database/schema";
import { z } from 'zod'

const NewPostSchema = z.object({
    id: z.number(),
    title: z.string(),
    content: z.string(),
    createdAt: z.date(),
})

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    const result: NewPost = await post.createPost(body);
    
    const parsed = NewPostSchema.safeParse(result)
    
    if (parsed.success) {
        return { success: true }
    }
  } catch (error: any) {
      if (error.statusCode) {
          throw error
      }

      throw createError({
          statusCode: 500,
          message: 'Failed created new post',
      })
  }
  
})
