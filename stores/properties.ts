import { defineStore } from 'pinia'
import type {
  Property,
  PaginatedResponse,
  SearchFilters,
  Favorite,
  Review,
  ReviewForm,
  AvailabilityResponse,
} from '~/types'

interface PropertiesState {
  properties: Property[]
  featuredProperties: Property[]
  property: Property | null
  favorites: Favorite[]
  reviews: Review[]
  pagination: {
    currentPage: number
    lastPage: number
    perPage: number
    total: number
  }
  filters: SearchFilters
  loading: boolean
  error: string | null
}

export const usePropertiesStore = defineStore('properties', {
  state: (): PropertiesState => ({
    properties: [],
    featuredProperties: [],
    property: null,
    favorites: [],
    reviews: [],
    pagination: {
      currentPage: 1,
      lastPage: 1,
      perPage: 12,
      total: 0,
    },
    filters: {
      page: 1,
      per_page: 12,
      sort: 'recommended',
    },
    loading: false,
    error: null,
  }),

  getters: {
    hasMore: (state) => state.pagination.currentPage < state.pagination.lastPage,
    isFavorite: (state) => (propertyId: number) =>
      state.favorites.some((fav) => fav.property_id === propertyId),
    propertyReviews: (state) => state.reviews,
    averageRating: (state) => {
      if (!state.reviews.length) return 0
      const sum = state.reviews.reduce((acc, review) => acc + review.rating, 0)
      return sum / state.reviews.length
    },
  },

  actions: {
    /**
     * Search properties
     */
    async searchProperties(filters: SearchFilters) {
      this.loading = true
      this.error = null
      this.filters = { ...this.filters, ...filters }

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<PaginatedResponse<Property>>('/search', {
          params: this.filters,
        })

        this.properties = data.data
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
     * Load more properties (pagination)
     */
    async loadMore() {
      if (!this.hasMore || this.loading) return

      this.filters.page = (this.filters.page || 1) + 1
      await this.searchProperties(this.filters)
    },

    /**
     * Get featured properties
     */
    async fetchFeaturedProperties() {
      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<{ data: Property[] }>('/properties/featured')

        this.featuredProperties = data.data
        return data.data
      } catch (error: any) {
        console.error('Failed to fetch featured properties:', error)
        return []
      }
    },

    /**
     * Get property by slug
     */
    async fetchProperty(slug: string) {
      this.loading = true
      this.error = null

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<{ data: Property }>(`/properties/${slug}`)

        this.property = data.data
        return data.data
      } catch (error: any) {
        this.error = getErrorMessage(error)
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Check availability
     */
    async checkAvailability(
      propertyId: number,
      checkIn: string,
      checkOut: string,
      guests: number,
      roomId?: number
    ): Promise<AvailabilityResponse> {
      const { $api } = useNuxtApp()
      const { data } = await $api.get<{ data: AvailabilityResponse }>(
        `/properties/${propertyId}/availability`,
        {
          params: { check_in: checkIn, check_out: checkOut, guests, room_id: roomId },
        }
      )

      return data.data
    },

    /**
     * Get property reviews
     */
    async fetchReviews(propertyId: number) {
      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<{ data: Review[] }>(
          `/properties/${propertyId}/reviews`
        )

        this.reviews = data.data
        return data.data
      } catch (error: any) {
        console.error('Failed to fetch reviews:', error)
        return []
      }
    },

    /**
     * Submit review
     */
    async submitReview(propertyId: number, review: ReviewForm) {
      const { $api } = useNuxtApp()
      const { data } = await $api.post<{ data: Review }>(
        `/properties/${propertyId}/reviews`,
        review
      )

      // Add review to local state
      this.reviews.unshift(data.data)
      return data.data
    },

    /**
     * Get user favorites
     */
    async fetchFavorites() {
      const authStore = useAuthStore()
      if (!authStore.isAuthenticated) return

      try {
        const { $api } = useNuxtApp()
        const { data } = await $api.get<{ data: Favorite[] }>('/user/favorites')

        this.favorites = data.data
        return data.data
      } catch (error: any) {
        console.error('Failed to fetch favorites:', error)
        return []
      }
    },

    /**
     * Add to favorites
     */
    async addToFavorites(propertyId: number) {
      const authStore = useAuthStore()
      if (!authStore.isAuthenticated) {
        throw new Error('Please login to add favorites')
      }

      const { $api } = useNuxtApp()
      const { data } = await $api.post<{ data: Favorite }>(`/user/favorites/${propertyId}`)

      this.favorites.push(data.data)
      return data.data
    },

    /**
     * Remove from favorites
     */
    async removeFromFavorites(propertyId: number) {
      const { $api } = useNuxtApp()
      await $api.delete(`/user/favorites/${propertyId}`)

      this.favorites = this.favorites.filter((fav) => fav.property_id !== propertyId)
    },

    /**
     * Toggle favorite
     */
    async toggleFavorite(propertyId: number) {
      if (this.isFavorite(propertyId)) {
        await this.removeFromFavorites(propertyId)
        return false
      } else {
        await this.addToFavorites(propertyId)
        return true
      }
    },

    /**
     * Clear filters
     */
    clearFilters() {
      this.filters = {
        page: 1,
        per_page: 12,
        sort: 'recommended',
      }
    },

    /**
     * Reset state
     */
    $reset() {
      this.properties = []
      this.featuredProperties = []
      this.property = null
      this.favorites = []
      this.reviews = []
      this.pagination = {
        currentPage: 1,
        lastPage: 1,
        perPage: 12,
        total: 0,
      }
      this.filters = {
        page: 1,
        per_page: 12,
        sort: 'recommended',
      }
      this.loading = false
      this.error = null
    },
  },

  persist: {
    storage: persistedState.localStorage,
    paths: ['favorites'],
  },
})
