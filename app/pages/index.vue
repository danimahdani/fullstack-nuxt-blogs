<script setup lang="ts">
import type { Post } from '~~/shared/types/post'

const { user } = useUserSession()
const toast = useToast()
const isModalOpen = ref<boolean>(false)
const isModalEditOpen = ref<boolean>(false)
const isModalDeleteOpen = ref<boolean>(false)
const search = ref<string>('')
const onlyMyBlogs = ref<boolean>(false)

const {
    data: postsData,
    refresh: refreshPosts,
    pending,
    error,
} = await useAsyncData<Post[]>(
    'blog-posts',
    async () => {
        const query: Record<string, any> = {}

        if (onlyMyBlogs.value && user.value) {
            query.authorId = user.value.id
        }

        return await $fetch('/api/post/all-post', { query })
    },
    {
        watch: [onlyMyBlogs, user],
    }
)

const posts = computed<Post[]>(() => {
    if (!postsData.value) return []

    let list = postsData.value
    if (search.value.trim()) {
        const s = search.value.toLowerCase()
        list = list.filter((post) => post.title.toLowerCase().includes(s))
    }

    return list
})

const handleCreatePost = async (body: Post) => {
    const result = await $fetch('/api/post/create', {
        method: 'POST',
        body,
    })

    if (result?.success) {
        toast.add({
            title: 'Success',
            description: 'Success create post',
            color: 'success',
        })
        isModalOpen.value = false
        await refreshPosts()
    }
}

const handleEditPost = async (body: Post) => {
    const result = await $fetch('/api/post/edit', {
        method: 'POST',
        body,
    })

    if (result?.success) {
        toast.add({
            title: 'Success',
            description: 'Success edit post',
            color: 'success',
        })
        isModalEditOpen.value = false
        await refreshPosts()
    }
}

const handleDeletePost = async (body: Post) => {
    const result = await $fetch('/api/post/delete', {
        method: 'POST',
        body,
    })

    if (result?.success) {
        toast.add({
            title: 'Success',
            description: 'Success delete post',
            color: 'success',
        })
        isModalEditOpen.value = false
        await refreshPosts()
    }
}
</script>

<template>
    <div class="max-w-4xl mx-auto mb-30">
        <h1 class="text-center text-4xl mt-24">The Blogs</h1>
        <div class="flex justify-end gap-x-2 items-center">
            <UCheckbox
                v-model="onlyMyBlogs"
                color="primary"
                size="xs"
                variant="card"
                label="Your Blogs"
            />
            <CreatePostForm
                v-model:isOpen="isModalOpen"
                @createPost="handleCreatePost"
            />
        </div>

        <UInput v-model="search" placeholder="Search..." class="w-full my-5" />

        <div v-if="pending" class="text-center py-10">
            <p>Loading posts...</p>
        </div>

        <div v-else-if="error" class="text-center py-10 text-red-500">
            <p>Error loading posts: {{ error.message }}</p>
        </div>

        <div v-else class="grid grid-cols-3 gap-5">
            <UBlogPost orientation="vertical" v-for="post in posts">
                <template #title>
                    {{ post.title }}
                </template>

                <template #description>
                    <p class="">{{ post.content }}</p>
                    <div
                        class="mt-4 flex items-center gap-2"
                        v-if="post.authorId == user?.id"
                    >
                        <EditPostForm
                            :post="post"
                            v-model:isOpen="isModalEditOpen"
                            @editPost="handleEditPost"
                        />
                        <DeletePost 
                            :post="post" 
                            @deletePost="handleDeletePost"
                            v-model:isOpen="isModalDeleteOpen"  
                        />
                    </div>
                    <div class="flex justify-end">
                      <UButton
                          trailing-icon="i-lucide-arrow-right"
                          color="primary"
                          size="md"
                          variant="ghost"
                          label="Read More"
                          :to="'/posts/'+post.id"
                      />
                    </div>
                </template>
            </UBlogPost>
        </div>
    </div>
</template>
