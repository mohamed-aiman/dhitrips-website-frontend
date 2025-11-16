<template>
  <LayoutMainLayout>
    <div class="bg-gray-50 py-12">
      <div class="container-custom">
        <h1 class="mb-8 text-3xl font-bold text-gray-900">{{ $t('account.favorites') }}</h1>

        <div v-if="loading" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Skeleton v-for="i in 8" :key="i" variant="rectangular" height="300px" />
        </div>

        <div v-else-if="favorites.length > 0" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <PropertyPropertyCard
            v-for="favorite in favorites"
            :key="favorite.id"
            :property="favorite.property!"
          />
        </div>

        <div v-else class="rounded-lg bg-white p-12 text-center shadow">
          <svg class="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p class="mt-4 text-gray-600">{{ $t('account.noFavorites') }}</p>
          <NuxtLink to="/search" class="mt-4 inline-block">
            <Button variant="primary">{{ $t('nav.search') }}</Button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const propertiesStore = usePropertiesStore()
const loading = ref(true)

const favorites = computed(() => propertiesStore.favorites)

onMounted(async () => {
  try {
    await propertiesStore.fetchFavorites()
  } finally {
    loading.value = false
  }
})
</script>
