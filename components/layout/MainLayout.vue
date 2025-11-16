<template>
  <div class="flex min-h-screen flex-col">
    <LayoutHeader />

    <main class="flex-1">
      <slot />
    </main>

    <LayoutFooter />
  </div>
</template>

<script setup lang="ts">
// Initialize auth on mount
const authStore = useAuthStore()
onMounted(() => {
  authStore.init()
})
</script>
