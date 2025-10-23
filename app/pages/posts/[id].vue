<script setup lang="ts">
const route = useRoute()

const { data: post, pending, error } = await useFetch<Post>(
  () => `/api/post/${route.params.id as string}`,
  { key: () => route.params.id as string}
)

</script>

<template>
  <div v-if="pending">Loading...</div>
  <div v-else-if="error">Terjadi error: {{ error.message }}</div>
  <div v-else>
    <h1 class="text-5xl">{{ post?.title }}</h1>
    <p class="mt-5 px-1">{{ post?.content }}</p>
  </div>
</template>
