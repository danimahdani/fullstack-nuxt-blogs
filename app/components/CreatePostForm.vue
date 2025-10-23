<template>
  <div>
    <UModal v-model:open="isOpen" title="Create Blog" v-if="loggedIn">
      <UButton label="Create Post" color="primary" variant="subtle" />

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

const emit = defineEmits(["createPost"]);
const isOpen = defineModel<boolean>('isOpen', { default: false })

const { loggedIn, user } = useUserSession()

const schema: z.ZodType<Post> = z.object({
  authorId: z.number().default(Number(user.value?.id)),
  title: z.string().nonempty('Title is required'),
  content: z.string().nonempty('Content is required')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  title: '',
  content: ''
})

const onSubmit = async (event: FormSubmitEvent<Schema>) => emit('createPost', event.data);
</script>

<style>

</style>