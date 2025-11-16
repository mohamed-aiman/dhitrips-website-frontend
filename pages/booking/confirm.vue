<template>
  <LayoutMainLayout>
    <div class="bg-gray-50 py-12">
      <div class="container-custom max-w-5xl">
        <h1 class="mb-8 text-3xl font-bold text-gray-900">{{ $t('booking.title') }}</h1>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Guest Details -->
            <div class="rounded-lg bg-white p-6 shadow">
              <h2 class="mb-4 text-xl font-semibold text-gray-900">{{ $t('booking.guestDetails') }}</h2>
              <div class="space-y-4">
                <Input
                  v-model="guestDetails.name"
                  :label="$t('auth.firstName') + ' & ' + $t('auth.lastName')"
                  required
                />
                <Input
                  v-model="guestDetails.email"
                  type="email"
                  :label="$t('auth.email')"
                  required
                />
                <Input
                  v-model="guestDetails.phone"
                  type="tel"
                  :label="$t('auth.phone')"
                  required
                />
              </div>
            </div>

            <!-- Payment -->
            <div class="rounded-lg bg-white p-6 shadow">
              <h2 class="mb-4 text-xl font-semibold text-gray-900">{{ $t('booking.paymentDetails') }}</h2>
              <div id="payment-element" class="mb-4"></div>

              <p class="mb-4 text-sm text-gray-600">{{ $t('booking.byBooking') }}</p>

              <Button
                variant="primary"
                size="lg"
                block
                :loading="processing"
                @click="handlePayment"
              >
                {{ $t('booking.confirmAndPay') }}
              </Button>
            </div>
          </div>

          <!-- Sidebar - Booking Summary -->
          <div class="lg:col-span-1">
            <BookingPriceBreakdown
              v-if="priceBreakdown"
              :breakdown="priceBreakdown"
            />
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
const router = useRouter()
const bookingsStore = useBookingsStore()
const authStore = useAuthStore()

const processing = ref(false)

const guestDetails = ref({
  name: authStore.fullName,
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
})

const priceBreakdown = ref({
  subtotal: 500,
  service_fee: 50,
  taxes: 45,
  discount: 0,
  total: 595,
  currency: 'USD',
  nights: 5,
})

const handlePayment = async () => {
  processing.value = true

  try {
    // Create booking
    const booking = await bookingsStore.createBooking({
      property_id: Number(route.query.property_id),
      check_in: route.query.check_in as string,
      check_out: route.query.check_out as string,
      guests: Number(route.query.guests),
    })

    // Process payment (simplified - in reality would use Stripe)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Redirect to success page
    router.push(`/booking/success?booking_id=${booking.id}`)
  } catch (error) {
    alert('Payment failed. Please try again.')
  } finally {
    processing.value = false
  }
}
</script>
