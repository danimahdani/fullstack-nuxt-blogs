export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const authorId = query.authorId ? Number(query.authorId) : undefined

    const result = await post.getPosts(authorId)

    return result
})
