import type { SearchFilters } from '~/types'

export const useFetchProperties = () => {
  const propertiesStore = usePropertiesStore()

  /**
   * Search properties with filters
   */
  const searchProperties = async (filters: SearchFilters) => {
    try {
      return await propertiesStore.searchProperties(filters)
    } catch (error) {
      console.error('Search properties error:', error)
      throw error
    }
  }

  /**
   * Fetch featured properties
   */
  const fetchFeatured = async () => {
    try {
      return await propertiesStore.fetchFeaturedProperties()
    } catch (error) {
      console.error('Fetch featured properties error:', error)
      return []
    }
  }

  /**
   * Fetch property by slug
   */
  const fetchProperty = async (slug: string) => {
    try {
      return await propertiesStore.fetchProperty(slug)
    } catch (error) {
      console.error('Fetch property error:', error)
      throw error
    }
  }

  /**
   * Load more properties (for infinite scroll)
   */
  const loadMore = async () => {
    if (!propertiesStore.hasMore || propertiesStore.loading) {
      return
    }

    try {
      return await propertiesStore.loadMore()
    } catch (error) {
      console.error('Load more properties error:', error)
      throw error
    }
  }

  /**
   * Check availability
   */
  const checkAvailability = async (
    propertyId: number,
    checkIn: string,
    checkOut: string,
    guests: number,
    roomId?: number
  ) => {
    try {
      return await propertiesStore.checkAvailability(propertyId, checkIn, checkOut, guests, roomId)
    } catch (error) {
      console.error('Check availability error:', error)
      throw error
    }
  }

  /**
   * Fetch property reviews
   */
  const fetchReviews = async (propertyId: number) => {
    try {
      return await propertiesStore.fetchReviews(propertyId)
    } catch (error) {
      console.error('Fetch reviews error:', error)
      return []
    }
  }

  /**
   * Toggle favorite
   */
  const toggleFavorite = async (propertyId: number) => {
    const authStore = useAuthStore()

    if (!authStore.isAuthenticated) {
      throw new Error('Please login to add favorites')
    }

    try {
      return await propertiesStore.toggleFavorite(propertyId)
    } catch (error) {
      console.error('Toggle favorite error:', error)
      throw error
    }
  }

  return {
    // State
    properties: computed(() => propertiesStore.properties),
    featuredProperties: computed(() => propertiesStore.featuredProperties),
    property: computed(() => propertiesStore.property),
    reviews: computed(() => propertiesStore.reviews),
    favorites: computed(() => propertiesStore.favorites),
    pagination: computed(() => propertiesStore.pagination),
    filters: computed(() => propertiesStore.filters),
    loading: computed(() => propertiesStore.loading),
    error: computed(() => propertiesStore.error),
    hasMore: computed(() => propertiesStore.hasMore),

    // Methods
    searchProperties,
    fetchFeatured,
    fetchProperty,
    loadMore,
    checkAvailability,
    fetchReviews,
    toggleFavorite,
    isFavorite: (propertyId: number) => propertiesStore.isFavorite(propertyId),
    clearFilters: () => propertiesStore.clearFilters(),
  }
}
