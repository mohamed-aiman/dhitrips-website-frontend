<template>
  <LayoutMainLayout>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-r from-primary-600 to-primary-800 py-20">
      <div class="container-custom">
        <div class="mx-auto max-w-3xl text-center">
          <h1 class="mb-4 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            {{ $t('home.title') }}
          </h1>
          <p class="mb-8 text-lg text-primary-100 md:text-xl">
            {{ $t('home.subtitle') }}
          </p>

          <!-- Search Bar -->
          <div class="rounded-lg bg-white p-4 shadow-xl">
            <form @submit.prevent="handleSearch">
              <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
                <Input
                  v-model="searchQuery.location"
                  :placeholder="$t('home.searchPlaceholder')"
                  required
                />
                <BookingDatePicker
                  v-model:check-in="searchQuery.checkIn"
                  v-model:check-out="searchQuery.checkOut"
                />
                <Button type="submit" variant="primary" size="lg" block>
                  {{ $t('home.searchButton') }}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Properties -->
    <section class="py-16">
      <div class="container-custom">
        <h2 class="mb-8 text-3xl font-bold text-gray-900">{{ $t('home.featuredProperties') }}</h2>

        <div v-if="loading" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <Skeleton v-for="i in 8" :key="i" variant="rectangular" height="300px" />
        </div>

        <div v-else-if="featuredProperties.length > 0" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <PropertyPropertyCard
            v-for="property in featuredProperties"
            :key="property.id"
            :property="property"
          />
        </div>

        <div v-else class="text-center text-gray-500">
          <p>No featured properties available</p>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="bg-gray-50 py-16">
      <div class="container-custom">
        <h2 class="mb-12 text-center text-3xl font-bold text-gray-900">{{ $t('home.whyChooseUs') }}</h2>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <!-- Benefit 1 -->
          <div class="text-center">
            <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
              <svg class="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('home.benefit1Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.benefit1Description') }}</p>
          </div>

          <!-- Benefit 2 -->
          <div class="text-center">
            <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
              <svg class="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('home.benefit2Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.benefit2Description') }}</p>
          </div>

          <!-- Benefit 3 -->
          <div class="text-center">
            <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
              <svg class="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 class="mb-2 text-xl font-semibold text-gray-900">{{ $t('home.benefit3Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.benefit3Description') }}</p>
          </div>
        </div>
      </div>
    </section>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
const router = useRouter()
const { fetchFeatured, featuredProperties, loading } = useFetchProperties()

const searchQuery = ref({
  location: '',
  checkIn: '',
  checkOut: '',
})

// SEO
useHead({
  title: 'Find Your Perfect Stay',
  meta: [
    { name: 'description', content: 'Discover and book amazing properties for your next trip with Dhitrips. Browse thousands of verified listings worldwide.' },
  ],
})

// Fetch featured properties
onMounted(async () => {
  await fetchFeatured()
})

const handleSearch = () => {
  router.push({
    path: '/search',
    query: {
      location: searchQuery.value.location,
      check_in: searchQuery.value.checkIn,
      check_out: searchQuery.value.checkOut,
    },
  })
}
</script>
