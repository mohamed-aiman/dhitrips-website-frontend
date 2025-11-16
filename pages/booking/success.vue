<template>
  <LayoutMainLayout>
    <div class="flex min-h-[80vh] items-center justify-center bg-gray-50 py-12">
      <div class="w-full max-w-2xl text-center">
        <div class="rounded-lg bg-white p-12 shadow-xl">
          <!-- Success Icon -->
          <div class="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg class="h-12 w-12 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 class="mb-4 text-3xl font-bold text-gray-900">{{ $t('booking.success') }}</h1>
          <p class="mb-8 text-gray-600">{{ $t('booking.successMessage') }}</p>

          <div v-if="booking" class="mb-8 rounded-lg bg-gray-50 p-6">
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="font-medium text-gray-700">{{ $t('booking.bookingReference') }}:</span>
                <span class="font-mono text-gray-900">#{{ booking.id }}</span>
              </div>
              <div class="flex justify-between">
                <span class="font-medium text-gray-700">Property:</span>
                <span class="text-gray-900">{{ booking.property?.title }}</span>
              </div>
              <div class="flex justify-between">
                <span class="font-medium text-gray-700">Dates:</span>
                <span class="text-gray-900">{{ formatDateRange(booking.check_in, booking.check_out) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="font-medium text-gray-700">Total:</span>
                <span class="text-gray-900 font-bold">{{ formatCurrency(booking.total_price, booking.currency) }}</span>
              </div>
            </div>
          </div>

          <div class="flex gap-4 justify-center">
            <NuxtLink to="/account/bookings">
              <Button variant="secondary">{{ $t('booking.viewBooking') }}</Button>
            </NuxtLink>
            <NuxtLink to="/">
              <Button variant="primary">{{ $t('nav.home') }}</Button>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const route = useRoute()
const bookingsStore = useBookingsStore()

const booking = ref(bookingsStore.currentBooking)

onMounted(async () => {
  if (route.query.booking_id) {
    await bookingsStore.fetchBooking(Number(route.query.booking_id))
    booking.value = bookingsStore.currentBooking
  }
})
</script>
