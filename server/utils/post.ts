import {db} from '../database/index'
import { NewPost, posts, Post } from '../database/schema'
import { eq } from 'drizzle-orm'


export const getPosts = async (authorId?: number): Promise<Post[]> => {
    const query = authorId
        ? db.select().from(posts).where(eq(posts.authorId, authorId))
        : db.select().from(posts)

    const postsList = await query
    return postsList
}

export const detailPost = async (postId:number): Promise<Post[]> => {
    const post = await db
        .select()
        .from(posts)
        .where(eq(posts.id, postId));
    
    return post;
}

export const editPost = async (post: Post): Promise<Post> => {
    const [result] = await db
        .update(posts)
        .set({
            title: post.title,
            content: post.content,
            updatedAt: new Date(),
        })
        .where(eq(posts.id, post.id))
        .returning()

    return result
}

export const deletePost = async (post: Post) => {
    const [ result ] = await db
        .delete(posts)
        .where(eq(posts.id, post.id))
        .returning()
    
    return result
}


export const createPost = async (post: NewPost): Promise<Post> => {
    const newPostBody: NewPost = {
        title: post.title,
        content: post.content,
        authorId: post.authorId,
        createdAt: new Date(),
        updatedAt: new Date(),
    }

    const [newPost] = await db.insert(posts).values(newPostBody).returning()
    return newPost
}

export default {
    detailPost,
    deletePost,
    editPost,
    getPosts,
    createPost,
}