<template>
  <LayoutMainLayout>
    <div class="container-custom py-8">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <!-- Filters Sidebar -->
        <aside class="lg:col-span-1">
          <div class="sticky top-20">
            <PropertyPropertyFilters
              v-model="filters"
              @apply="handleApplyFilters"
            />
          </div>
        </aside>

        <!-- Results -->
        <main class="lg:col-span-3">
          <!-- Header -->
          <div class="mb-6 flex items-center justify-between">
            <div>
              <h1 class="text-2xl font-bold text-gray-900">{{ $t('search.title') }}</h1>
              <p v-if="!loading" class="text-gray-600">
                {{ $t('search.resultsCount', { count: pagination.total }) }}
              </p>
            </div>

            <!-- Sort -->
            <select
              v-model="filters.sort"
              class="rounded-lg border-gray-300 px-4 py-2"
              @change="handleSearch"
            >
              <option value="recommended">{{ $t('search.sortOptions.recommended') }}</option>
              <option value="price_asc">{{ $t('search.sortOptions.priceLowToHigh') }}</option>
              <option value="price_desc">{{ $t('search.sortOptions.priceHighToLow') }}</option>
              <option value="rating">{{ $t('search.sortOptions.rating') }}</option>
              <option value="newest">{{ $t('search.sortOptions.newest') }}</option>
            </select>
          </div>

          <!-- Loading State -->
          <div v-if="loading" class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Skeleton v-for="i in 9" :key="i" variant="rectangular" height="400px" />
          </div>

          <!-- Results Grid -->
          <div v-else-if="properties.length > 0" class="space-y-6">
            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <PropertyPropertyCard
                v-for="property in properties"
                :key="property.id"
                :property="property"
              />
            </div>

            <!-- Pagination -->
            <UiPagination
              v-if="pagination.lastPage > 1"
              :current-page="pagination.currentPage"
              :total-pages="pagination.lastPage"
              :from="(pagination.currentPage - 1) * pagination.perPage + 1"
              :to="Math.min(pagination.currentPage * pagination.perPage, pagination.total)"
              :total="pagination.total"
              @page-change="handlePageChange"
            />
          </div>

          <!-- No Results -->
          <div v-else class="py-12 text-center">
            <svg class="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">{{ $t('search.noResults') }}</h3>
            <Button variant="primary" class="mt-4" @click="clearFilters">
              {{ $t('common.clear') }} {{ $t('search.filters') }}
            </Button>
          </div>
        </main>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const { searchProperties, properties, pagination, loading, clearFilters: resetFilters } = useFetchProperties()

const filters = ref({
  location: (route.query.location as string) || '',
  check_in: (route.query.check_in as string) || '',
  check_out: (route.query.check_out as string) || '',
  guests: route.query.guests ? Number(route.query.guests) : undefined,
  page: route.query.page ? Number(route.query.page) : 1,
  per_page: 12,
  sort: (route.query.sort as any) || 'recommended',
})

// SEO
useHead({
  title: 'Search Properties',
  meta: [
    { name: 'description', content: 'Search and find the perfect property for your next stay.' },
  ],
})

// Initial search
onMounted(async () => {
  await handleSearch()
})

const handleSearch = async () => {
  // Update URL
  await router.push({ query: { ...filters.value } })

  // Search
  await searchProperties(filters.value)
}

const handleApplyFilters = () => {
  filters.value.page = 1
  handleSearch()
}

const handlePageChange = (page: number) => {
  filters.value.page = page
  handleSearch()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const clearFilters = () => {
  resetFilters()
  filters.value = {
    page: 1,
    per_page: 12,
    sort: 'recommended',
  }
  handleSearch()
}

// Watch route changes
watch(() => route.query, (newQuery) => {
  filters.value = {
    ...filters.value,
    ...newQuery,
    page: newQuery.page ? Number(newQuery.page) : 1,
  }
})
</script>
