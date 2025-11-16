import type { Stripe, StripeElements, StripeCardElement } from '@stripe/stripe-js'

export const useStripe = () => {
  const { $stripe } = useNuxtApp()
  const bookingsStore = useBookingsStore()

  /**
   * Create payment intent for booking
   */
  const createPaymentIntent = async (bookingId: number) => {
    try {
      return await bookingsStore.createPaymentIntent(bookingId)
    } catch (error) {
      console.error('Create payment intent error:', error)
      throw error
    }
  }

  /**
   * Confirm card payment
   */
  const confirmCardPayment = async (
    clientSecret: string,
    cardElement: StripeCardElement,
    billingDetails?: {
      name: string
      email: string
      phone?: string
      address?: {
        city?: string
        country?: string
        line1?: string
        line2?: string
        postal_code?: string
        state?: string
      }
    }
  ) => {
    if (!$stripe) {
      throw new Error('Stripe is not loaded')
    }

    try {
      const result = await $stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: billingDetails,
        },
      })

      if (result.error) {
        throw new Error(result.error.message)
      }

      return result.paymentIntent
    } catch (error) {
      console.error('Confirm card payment error:', error)
      throw error
    }
  }

  /**
   * Create Stripe Elements
   */
  const createElements = (clientSecret?: string): StripeElements | null => {
    if (!$stripe) {
      console.error('Stripe is not loaded')
      return null
    }

    const options = clientSecret
      ? {
          clientSecret,
          appearance: {
            theme: 'stripe' as const,
            variables: {
              colorPrimary: '#2563eb',
              colorBackground: '#ffffff',
              colorText: '#1f2937',
              colorDanger: '#ef4444',
              fontFamily: 'Inter, system-ui, sans-serif',
              spacingUnit: '4px',
              borderRadius: '8px',
            },
          },
        }
      : {
          appearance: {
            theme: 'stripe' as const,
            variables: {
              colorPrimary: '#2563eb',
              colorBackground: '#ffffff',
              colorText: '#1f2937',
              colorDanger: '#ef4444',
              fontFamily: 'Inter, system-ui, sans-serif',
              spacingUnit: '4px',
              borderRadius: '8px',
            },
          },
        }

    return $stripe.elements(options as any)
  }

  /**
   * Process payment for booking
   */
  const processPayment = async (
    bookingId: number,
    cardElement: StripeCardElement,
    billingDetails: {
      name: string
      email: string
      phone?: string
    }
  ) => {
    try {
      // Create payment intent
      const paymentIntent = await createPaymentIntent(bookingId)

      // Confirm payment
      const result = await confirmCardPayment(
        paymentIntent.client_secret,
        cardElement,
        billingDetails
      )

      // Confirm payment on backend
      if (result?.payment_method) {
        const paymentMethodId =
          typeof result.payment_method === 'string'
            ? result.payment_method
            : result.payment_method.id

        await bookingsStore.confirmPayment(bookingId, paymentMethodId)
      }

      return result
    } catch (error) {
      console.error('Process payment error:', error)
      throw error
    }
  }

  return {
    stripe: $stripe as Stripe | null,
    createPaymentIntent,
    confirmCardPayment,
    createElements,
    processPayment,
  }
}
