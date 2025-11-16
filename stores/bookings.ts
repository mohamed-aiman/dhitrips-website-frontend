import { defineStore } from 'pinia'
import type { Booking, BookingForm, PaginatedResponse, PaymentIntent } from '~/types'

interface BookingsState {
  bookings: Booking[]
  currentBooking: Booking | null
  loading: boolean
  error: string | null
  pagination: {
    currentPage: number
    lastPage: number
    perPage: number
    total: number
  }
}

export const useBookingsStore = defineStore('bookings', {
  state: (): BookingsState => ({
    bookings: [],
    currentBooking: null,
    loading: false,
    error: null,
    pagination: {
      currentPage: 1,
      lastPage: 1,
      perPage: 10,
      total: 0,
    },
  }),

  getters: {
    upcomingBookings: (state) =>
      state.bookings.filter(
        (booking) =>
          ['pending', 'confirmed'].includes(booking.status) &&
          new Date(booking.check_in) >= new Date()
      ),

    pastBookings: (state) =>
      state.bookings.filter(
        (booking) =>
          booking.status === 'checked_out' || new Date(booking.check_out) < new Date()
      ),

    cancelledBookings: (state) =>
      state.bookings.filter((booking) => booking.status === 'cancelled'),

    hasUpcoming: (state) =>
      state.bookings.some(
        (booking) =>
          ['pending', 'confirmed'].includes(booking.status) &&
          new Date(booking.check_in) >= new Date()
      ),
  },

  actions: {
    /**
     * Fetch user bookings
     */
    async fetchBookings(page: number = 1) {
      const authStore = useAuthStore()
      if (!authStore.isAuthenticated) {
        throw new Error('User must be authenticated')
      }

      this.loading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<PaginatedResponse<Booking>>('/user/bookings', {
          params: { page, per_page: this.pagination.perPage },
        })

        this.bookings = data.data
        this.pagination = {
          currentPage: data.meta.current_page,
          lastPage: data.meta.last_page,
          perPage: data.meta.per_page,
          total: data.meta.total,
        }

        return data
      } catch (error: any) {
        this.error = getErrorMessage(error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch booking by ID
     */
    async fetchBooking(bookingId: number) {
      this.loading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<{ data: Booking }>(`/bookings/${bookingId}`)

        this.currentBooking = data.data
        return data.data
      } catch (error: any) {
        this.error = getErrorMessage(error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Create booking
     */
    async createBooking(bookingData: BookingForm) {
      const authStore = useAuthStore()
      if (!authStore.isAuthenticated) {
        throw new Error('Please login to make a booking')
      }

      this.loading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.post<{ data: Booking }>('/bookings', bookingData)

        this.currentBooking = data.data
        this.bookings.unshift(data.data)

        return data.data
      } catch (error: any) {
        this.error = getErrorMessage(error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Create payment intent for booking
     */
    async createPaymentIntent(bookingId: number): Promise<PaymentIntent> {
      const { $api } = useNuxtApp()
      const { data } = await $api.post<{ data: PaymentIntent }>(
        `/payments/create-intent`,
        { booking_id: bookingId }
      )

      return data.data
    },

    /**
     * Confirm payment
     */
    async confirmPayment(bookingId: number, paymentMethodId: string) {
      const { $api } = useNuxtApp()
      const { data } = await $api.post<{ data: Booking }>(
        `/payments/${bookingId}/confirm`,
        { payment_method_id: paymentMethodId }
      )

      // Update booking in state
      const index = this.bookings.findIndex((b) => b.id === bookingId)
      if (index !== -1) {
        this.bookings[index] = data.data
      }

      if (this.currentBooking?.id === bookingId) {
        this.currentBooking = data.data
      }

      return data.data
    },

    /**
     * Cancel booking
     */
    async cancelBooking(bookingId: number, reason?: string) {
      this.loading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.post<{ data: Booking }>(
          `/bookings/${bookingId}/cancel`,
          { reason }
        )

        // Update booking status in state
        const index = this.bookings.findIndex((b) => b.id === bookingId)
        if (index !== -1) {
          this.bookings[index] = data.data
        }

        if (this.currentBooking?.id === bookingId) {
          this.currentBooking = data.data
        }

        return data.data
      } catch (error: any) {
        this.error = getErrorMessage(error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Download invoice
     */
    async downloadInvoice(bookingId: number) {
      const { $api } = useNuxtApp()
      const response = await $api.get(`/bookings/${bookingId}/invoice`, {
        responseType: 'blob',
      })

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `invoice-${bookingId}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    },

    /**
     * Clear current booking
     */
    clearCurrentBooking() {
      this.currentBooking = null
    },

    /**
     * Reset state
     */
    $reset() {
      this.bookings = []
      this.currentBooking = null
      this.loading = false
      this.error = null
      this.pagination = {
        currentPage: 1,
        lastPage: 1,
        perPage: 10,
        total: 0,
      }
    },
  },
})
