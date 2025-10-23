<script setup lang="ts">
  const { fetch } = useUserSession();
  const toast = useToast();
  const handleLogin = async (form: { email: string; password: string }) => {
    
    try {
      await $fetch("/api/auth/login", {
        method: "POST",
        body: form,
      });
      await fetch();
      navigateTo("/protected");
    } catch (error) {
      if (error && typeof error === "object" && "statusMessage" in error) {
        toast.add({
          color: "error",
          title: "Login failed",
          description: error.statusMessage as string,
        });
      } else {
        console.error(error);
      }
    }
  };
</script>

<template>
  <div>
    <LoginForm @login="handleLogin" />
  </div>
</template>