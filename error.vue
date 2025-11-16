<template>
  <LayoutMainLayout>
    <div class="flex min-h-[80vh] items-center justify-center bg-gray-50 py-12">
      <div class="text-center">
        <h1 class="mb-4 text-6xl font-bold text-gray-900">{{ statusCode }}</h1>
        <h2 class="mb-4 text-2xl font-semibold text-gray-700">{{ title }}</h2>
        <p class="mb-8 text-gray-600">{{ message }}</p>

        <div class="flex gap-4 justify-center">
          <Button variant="secondary" @click="handleBack">
            {{ $t('common.goBack') }}
          </Button>
          <NuxtLink to="/">
            <Button variant="primary">{{ $t('nav.home') }}</Button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
const props = defineProps<{
  error: {
    statusCode: number
    statusMessage: string
    message: string
  }
}>()

const statusCode = props.error.statusCode || 500
const title = computed(() => {
  if (statusCode === 404) return 'Page Not Found'
  if (statusCode === 500) return 'Server Error'
  return 'Error'
})

const message = computed(() => {
  return props.error.message || props.error.statusMessage || 'Something went wrong'
})

const handleBack = () => {
  window.history.back()
}
</script>
