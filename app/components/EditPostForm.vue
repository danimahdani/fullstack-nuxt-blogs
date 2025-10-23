<template>
  <div>
    <UModal v-model:open="isOpen" title="Create Blog" v-if="loggedIn">
      <UButton label="Edit" color="warning" variant="outline" />

      <template #body>
        <div class="w-full">
          <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
            <UFormField label="Title" name="title">
              <UInput v-model="state.title" />
            </UFormField>

            <UFormField label="Content" name="content">
              <UTextarea v-model="state.content" autoresize class="w-full" />
            </UFormField>

            <UButton type="submit">
              Submit
            </UButton>
          </UForm>

        </div>
      </template>
    </UModal>
  </div>
</template>

<script lang="ts" setup>
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import type { Post } from '~~/shared/types/post';

const emit = defineEmits(["editPost"]);
const isOpen = defineModel<boolean>('isOpen', { required:true, default: false })
const props = defineProps<{
  post: Post
}>()

const { loggedIn, user } = useUserSession()

const schema: z.ZodType<Post> = z.object({
  id: z.number(),
  authorId: z.number().default(Number(user.value?.id)),
  title: z.string().nonempty('Title is required'),
  content: z.string().nonempty('Content is required')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  id: props.post.id,
  title: props.post.title,
  content: props.post.content
})

const onSubmit = async (event: FormSubmitEvent<Schema>) => emit('editPost', event.data);
</script>

<style>

</style>