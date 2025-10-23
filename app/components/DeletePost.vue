<template>
    <div>
        <UModal v-model:open="isOpen" title="Delete Blog" v-if="loggedIn">
            <UButton
                trailing-icon="i-lucide-delete"
                color="error"
                size="md"
                variant="ghost"
                label="Delete"
            />

            <template #body>
                <span> Are you sure to delete ? </span>
            </template>

            <template #footer="{ close }">
                <UButton
                    label="Cancel"
                    color="neutral"
                    variant="outline"
                    @click="close"
                />
                <UButton label="Submit" color="error" @click="onSubmit" />
            </template>
        </UModal>
    </div>
</template>

<script lang="ts" setup>
import type { Post } from '~~/shared/types/post'

const emit = defineEmits(['deletePost'])
const isOpen = defineModel<boolean>('isOpen', {
    required: true,
    default: false,
})

const props = defineProps<{
    post: Post
}>()

const { loggedIn } = useUserSession()

const onSubmit = async () =>
    emit('deletePost', props.post)
</script>

<style></style>
