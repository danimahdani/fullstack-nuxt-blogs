<template>
  <div class="max-w-4xl mx-auto mt-10">
    <div class="flex justify-between">
      <ULink to="/">Home</ULink>
        <div v-if="!loggedIn" class="flex justify-end gap-x-8">
          <ULink to="/login">Login</ULink>
          <ULink to="/register">Register</ULink>
        </div>
        <div v-else>
          <ULink to="/protected">{{ user.name }}</ULink>
        </div>
    </div>
      <slot />
  </div>
</template>

<script setup>
const { loggedIn, user } = useUserSession()
</script>