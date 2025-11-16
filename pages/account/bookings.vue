<template>
  <LayoutMainLayout>
    <div class="bg-gray-50 py-12">
      <div class="container-custom">
        <h1 class="mb-8 text-3xl font-bold text-gray-900">{{ $t('account.bookings') }}</h1>

        <div class="space-y-6">
          <!-- Tabs -->
          <div class="border-b border-gray-200">
            <nav class="-mb-px flex space-x-8">
              <button
                :class="tabClasses('upcoming')"
                @click="activeTab = 'upcoming'"
              >
                {{ $t('account.upcomingBookings') }}
              </button>
              <button
                :class="tabClasses('past')"
                @click="activeTab = 'past'"
              >
                {{ $t('account.pastBookings') }}
              </button>
              <button
                :class="tabClasses('cancelled')"
                @click="activeTab = 'cancelled'"
              >
                {{ $t('account.cancelledBookings') }}
              </button>
            </nav>
          </div>

          <!-- Loading -->
          <div v-if="loading" class="space-y-4">
            <Skeleton v-for="i in 3" :key="i" variant="rectangular" height="200px" />
          </div>

          <!-- Bookings List -->
          <div v-else-if="displayBookings.length > 0" class="space-y-4">
            <div
              v-for="booking in displayBookings"
              :key="booking.id"
              class="rounded-lg bg-white p-6 shadow"
            >
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900">{{ booking.property?.title }}</h3>
                  <p class="text-gray-600">
                    {{ formatDateRange(booking.check_in, booking.check_out) }}
                  </p>
                  <p class="mt-2 text-sm text-gray-500">
                    {{ booking.guests }} {{ $t('property.guests', booking.guests) }}
                  </p>
                  <div class="mt-2">
                    <Badge :variant="bookingStatusVariant(booking.status)">
                      {{ booking.status }}
                    </Badge>
                  </div>
                </div>
                <div class="text-right">
                  <p class="text-xl font-bold text-gray-900">
                    {{ formatCurrency(booking.total_price, booking.currency) }}
                  </p>
                  <NuxtLink
                    :to="`/account/bookings/${booking.id}`"
                    class="mt-2 inline-block text-sm text-primary-600 hover:text-primary-700"
                  >
                    View Details
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-else class="rounded-lg bg-white p-12 text-center shadow">
            <p class="text-gray-600">{{ $t('account.noBookings') }}</p>
            <NuxtLink to="/search" class="mt-4 inline-block">
              <Button variant="primary">{{ $t('nav.search') }}</Button>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
import type { BookingStatus } from '~/types'

definePageMeta({
  middleware: 'auth',
})

const bookingsStore = useBookingsStore()
const loading = ref(true)
const activeTab = ref<'upcoming' | 'past' | 'cancelled'>('upcoming')

onMounted(async () => {
  try {
    await bookingsStore.fetchBookings()
  } finally {
    loading.value = false
  }
})

const displayBookings = computed(() => {
  if (activeTab.value === 'upcoming') {
    return bookingsStore.upcomingBookings
  } else if (activeTab.value === 'past') {
    return bookingsStore.pastBookings
  } else {
    return bookingsStore.cancelledBookings
  }
})

const tabClasses = (tab: string) => {
  const base = 'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium transition-colors'
  const active = activeTab.value === tab
    ? 'border-primary-600 text-primary-600'
    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'

  return [base, active].join(' ')
}

const bookingStatusVariant = (status: BookingStatus) => {
  const variants: Record<BookingStatus, any> = {
    pending: 'warning',
    confirmed: 'success',
    checked_in: 'primary',
    checked_out: 'gray',
    cancelled: 'danger',
    no_show: 'danger',
  }

  return variants[status] || 'gray'
}
</script>
