import { loadStripe, type Stripe } from '@stripe/stripe-js'

export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig()
  const stripeKey = config.public.stripePublishableKey

  let stripe: Stripe | null = null

  if (stripeKey) {
    try {
      stripe = await loadStripe(stripeKey)
    } catch (error) {
      console.error('Failed to load Stripe:', error)
    }
  } else {
    console.warn('Stripe publishable key not configured')
  }

  return {
    provide: {
      stripe,
    },
  }
})
