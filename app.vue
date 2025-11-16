<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// Initialize auth store on app mount
const authStore = useAuthStore()

onMounted(async () => {
  await authStore.init()
})
</script>
