<template>
  <LayoutMainLayout>
    <div v-if="loading" class="container-custom py-8">
      <Skeleton variant="rectangular" height="400px" class="mb-4" />
      <Skeleton variant="text" height="40px" class="mb-2" />
      <Skeleton variant="text" height="200px" />
    </div>

    <div v-else-if="property" class="pb-12">
      <!-- Images -->
      <div class="container-custom py-4">
        <UiImageCarousel :images="property.images" show-thumbnails />
      </div>

      <!-- Content -->
      <div class="container-custom">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <!-- Main Content -->
          <div class="lg:col-span-2">
            <!-- Title & Location -->
            <div class="mb-6">
              <h1 class="mb-2 text-3xl font-bold text-gray-900">{{ property.title }}</h1>
              <div class="flex items-center gap-4 text-gray-600">
                <span>{{ property.city }}, {{ property.country }}</span>
                <span>•</span>
                <RatingStars v-if="property.rating_avg" :rating="property.rating_avg" :count="property.rating_count" />
              </div>
            </div>

            <!-- Quick Info -->
            <div class="mb-8 flex flex-wrap gap-6 text-gray-700">
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>{{ property.max_guests }} guests</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>{{ property.bedrooms }} bedrooms</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{{ property.bathrooms }} bathrooms</span>
              </div>
            </div>

            <div class="divider mb-8"></div>

            <!-- Description -->
            <div class="mb-8">
              <h2 class="mb-4 text-2xl font-semibold text-gray-900">{{ $t('property.description') }}</h2>
              <p class="whitespace-pre-line text-gray-700">{{ property.description }}</p>
            </div>

            <!-- Amenities -->
            <div v-if="property.amenities?.length" class="mb-8">
              <h2 class="mb-4 text-2xl font-semibold text-gray-900">{{ $t('property.amenities') }}</h2>
              <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
                <div v-for="amenity in property.amenities" :key="amenity.id" class="flex items-center gap-2">
                  <svg class="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-gray-700">{{ amenity.name }}</span>
                </div>
              </div>
            </div>

            <!-- Map -->
            <div class="mb-8">
              <h2 class="mb-4 text-2xl font-semibold text-gray-900">{{ $t('property.location') }}</h2>
              <PropertyPropertyMap
                :markers="[{
                  id: property.id,
                  position: { lat: property.latitude, lng: property.longitude },
                  title: property.title,
                }]"
                :center="{ lat: property.latitude, lng: property.longitude }"
                height="400px"
              />
              <p class="mt-2 text-gray-600">{{ property.address }}, {{ property.city }}, {{ property.country }}</p>
            </div>

            <!-- Reviews -->
            <div class="mb-8">
              <h2 class="mb-4 text-2xl font-semibold text-gray-900">{{ $t('property.reviews') }}</h2>
              <p class="text-gray-600">Reviews coming soon...</p>
            </div>
          </div>

          <!-- Booking Sidebar -->
          <div class="lg:col-span-1">
            <div class="sticky top-20">
              <div class="rounded-lg border border-gray-200 bg-white p-6 shadow-lg">
                <div class="mb-4">
                  <p class="text-3xl font-bold text-gray-900">
                    {{ formatCurrency(property.base_price, property.currency) }}
                  </p>
                  <p class="text-gray-600">{{ $t('property.perNight') }}</p>
                </div>

                <form @submit.prevent="handleBooking">
                  <BookingDatePicker
                    v-model:check-in="bookingData.checkIn"
                    v-model:check-out="bookingData.checkOut"
                    class="mb-4"
                  />

                  <BookingGuestsSelector
                    v-model="guests"
                    :max-guests="property.max_guests"
                    class="mb-4"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    block
                    :disabled="!canBook"
                  >
                    {{ $t('property.bookNow') }}
                  </Button>
                </form>

                <p class="mt-4 text-center text-sm text-gray-500">
                  {{ $t('booking.byBooking') }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="container-custom py-12 text-center">
      <h1 class="text-2xl font-bold text-gray-900">Property not found</h1>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
import type { GuestsSelection } from '~/types'

const route = useRoute()
const router = useRouter()
const { fetchProperty, property, loading } = useFetchProperties()
const { isAuthenticated } = useAuth()

const slug = route.params.slug as string

const bookingData = ref({
  checkIn: '',
  checkOut: '',
})

const guests = ref<GuestsSelection>({
  adults: 2,
  children: 0,
  infants: 0,
})

const canBook = computed(() => {
  return bookingData.value.checkIn && bookingData.value.checkOut
})

// Fetch property
onMounted(async () => {
  await fetchProperty(slug)
})

// SEO
useHead(() => {
  if (!property.value) return {}

  const seo = generatePropertySeo(property.value, useRuntimeConfig().public.appUrl)

  return {
    title: seo.title,
    meta: generateMetaTags(seo),
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(generatePropertyJsonLd(property.value, useRuntimeConfig().public.appUrl)),
      },
    ],
  }
})

const handleBooking = () => {
  if (!isAuthenticated.value) {
    router.push(`/auth/login?returnUrl=${route.fullPath}`)
    return
  }

  // Navigate to booking confirmation
  router.push({
    path: '/booking/confirm',
    query: {
      property_id: property.value?.id,
      check_in: bookingData.value.checkIn,
      check_out: bookingData.value.checkOut,
      guests: guests.value.adults + guests.value.children,
    },
  })
}
</script>
