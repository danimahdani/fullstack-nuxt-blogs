export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id')

    const [ getPostById ] = await post.detailPost(Number(id));
    
    return getPostById
})
