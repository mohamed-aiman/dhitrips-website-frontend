<template>
  <div class="card-hover group cursor-pointer">
    <NuxtLink :to="`/properties/${property.slug}`">
      <!-- Image -->
      <div class="relative aspect-4-3 overflow-hidden rounded-t-lg bg-gray-200">
        <NuxtImg
          v-if="primaryImage"
          :src="primaryImage.url"
          :alt="property.title"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div v-else class="flex h-full w-full items-center justify-center">
          <span class="text-gray-400">No image</span>
        </div>

        <!-- Favorite Button -->
        <button
          type="button"
          class="absolute right-2 top-2 rounded-full bg-white/90 p-2 shadow-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          @click.prevent="toggleFavorite"
        >
          <svg
            class="h-5 w-5 transition-colors"
            :class="isFavorited ? 'fill-red-500 text-red-500' : 'fill-none text-gray-600'"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      <!-- Content -->
      <div class="p-4">
        <!-- Location & Type -->
        <div class="mb-2 flex items-center justify-between">
          <p class="text-sm font-medium text-gray-600">
            {{ property.city }}, {{ property.country }}
          </p>
          <Badge variant="gray" size="sm">{{ formatPropertyType(property.property_type) }}</Badge>
        </div>

        <!-- Title -->
        <h3 class="mb-2 line-clamp-2 text-lg font-semibold text-gray-900">
          {{ property.title }}
        </h3>

        <!-- Details -->
        <div class="mb-3 flex items-center gap-4 text-sm text-gray-600">
          <span>{{ property.bedrooms }} {{ $t('property.bedrooms', property.bedrooms) }}</span>
          <span>•</span>
          <span>{{ property.max_guests }} {{ $t('property.guests', property.max_guests) }}</span>
        </div>

        <!-- Rating & Price -->
        <div class="flex items-center justify-between">
          <div v-if="property.rating_avg" class="flex items-center">
            <RatingStars :rating="property.rating_avg" :count="property.rating_count" :show-rating="false" />
            <span class="ml-1 text-sm font-medium text-gray-900">
              {{ formatRating(property.rating_avg) }}
            </span>
            <span v-if="property.rating_count" class="ml-1 text-sm text-gray-500">
              ({{ property.rating_count }})
            </span>
          </div>
          <div class="text-right">
            <p class="text-lg font-bold text-gray-900">
              {{ formatCurrency(property.base_price, property.currency) }}
            </p>
            <p class="text-sm text-gray-600">{{ $t('property.perNight') }}</p>
          </div>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import type { Property } from '~/types'

interface Props {
  property: Property
}

const props = defineProps<Props>()

const propertiesStore = usePropertiesStore()
const { isAuthenticated } = useAuth()

const primaryImage = computed(() =>
  props.property.images.find((img) => img.is_primary) || props.property.images[0]
)

const isFavorited = computed(() => propertiesStore.isFavorite(props.property.id))

const toggleFavorite = async (event: Event) => {
  event.preventDefault()
  event.stopPropagation()

  if (!isAuthenticated.value) {
    // Redirect to login
    navigateTo('/auth/login?returnUrl=' + useRoute().fullPath)
    return
  }

  try {
    await propertiesStore.toggleFavorite(props.property.id)
  } catch (error) {
    console.error('Toggle favorite error:', error)
  }
}

const formatPropertyType = (type: string) => {
  return type.charAt(0).toUpperCase() + type.slice(1)
}
</script>
