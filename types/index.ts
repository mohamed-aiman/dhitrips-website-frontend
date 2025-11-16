// User types
export interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  phone?: string
  profile_picture?: string
  role: 'guest' | 'owner' | 'admin'
  email_verified_at?: string
  created_at: string
  updated_at: string
}

// Property types
export interface Property {
  id: number
  owner_id: number
  title: string
  slug: string
  description: string
  property_type: PropertyType
  address: string
  city: string
  state: string
  country: string
  postal_code: string
  latitude: number
  longitude: number
  bedrooms: number
  bathrooms: number
  max_guests: number
  base_price: number
  currency: string
  status: PropertyStatus
  amenities: Amenity[]
  images: PropertyImage[]
  rooms: Room[]
  owner?: User
  rating_avg?: number
  rating_count?: number
  created_at: string
  updated_at: string
}

export type PropertyType = 'apartment' | 'house' | 'villa' | 'condo' | 'cabin' | 'other'
export type PropertyStatus = 'active' | 'inactive' | 'pending'

export interface PropertyImage {
  id: number
  property_id: number
  url: string
  caption?: string
  order: number
  is_primary: boolean
  created_at: string
}

export interface Amenity {
  id: number
  name: string
  icon?: string
  category: string
}

export interface Room {
  id: number
  property_id: number
  name: string
  type: string
  max_guests: number
  beds: number
  base_price: number
  status: 'available' | 'unavailable'
  created_at: string
  updated_at: string
}

// Booking types
export interface Booking {
  id: number
  property_id: number
  room_id?: number
  guest_id: number
  check_in: string
  check_out: string
  guests: number
  total_price: number
  currency: string
  status: BookingStatus
  payment_status: PaymentStatus
  special_requests?: string
  guest?: User
  property?: Property
  room?: Room
  payment?: Payment
  cancellation?: Cancellation
  created_at: string
  updated_at: string
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'checked_in'
  | 'checked_out'
  | 'cancelled'
  | 'no_show'

export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed'

// Payment types
export interface Payment {
  id: number
  booking_id: number
  amount: number
  currency: string
  payment_method: string
  payment_gateway: string
  transaction_id?: string
  status: PaymentStatus
  paid_at?: string
  created_at: string
  updated_at: string
}

export interface PaymentIntent {
  client_secret: string
  amount: number
  currency: string
}

// Review types
export interface Review {
  id: number
  property_id: number
  booking_id?: number
  guest_id: number
  rating: number
  cleanliness_rating?: number
  accuracy_rating?: number
  checkin_rating?: number
  communication_rating?: number
  location_rating?: number
  value_rating?: number
  comment?: string
  reply?: string
  status: 'pending' | 'approved' | 'rejected'
  guest?: User
  created_at: string
  updated_at: string
}

// Favorite types
export interface Favorite {
  id: number
  user_id: number
  property_id: number
  property?: Property
  created_at: string
}

// Cancellation types
export interface Cancellation {
  id: number
  booking_id: number
  reason?: string
  cancelled_by: 'guest' | 'owner' | 'admin'
  refund_amount?: number
  refund_status?: 'pending' | 'processed' | 'rejected'
  cancelled_at: string
  created_at: string
}

// Message types
export interface Message {
  id: number
  sender_id: number
  receiver_id: number
  booking_id?: number
  property_id?: number
  message: string
  is_read: boolean
  sender?: User
  receiver?: User
  created_at: string
  updated_at: string
}

// Notification types
export interface Notification {
  id: number
  user_id: number
  type: string
  title: string
  message: string
  data?: Record<string, any>
  is_read: boolean
  read_at?: string
  created_at: string
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message?: string
  status?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
  links: PaginationLinks
}

export interface PaginationMeta {
  current_page: number
  from: number
  last_page: number
  per_page: number
  to: number
  total: number
}

export interface PaginationLinks {
  first: string | null
  last: string | null
  prev: string | null
  next: string | null
}

// Search & Filter types
export interface SearchFilters {
  location?: string
  city?: string
  check_in?: string
  check_out?: string
  guests?: number
  bedrooms?: number
  bathrooms?: number
  min_price?: number
  max_price?: number
  property_type?: PropertyType[]
  amenities?: number[]
  min_rating?: number
  sort?: SearchSortOption
  page?: number
  per_page?: number
}

export type SearchSortOption =
  | 'recommended'
  | 'price_asc'
  | 'price_desc'
  | 'rating'
  | 'newest'

// Form types
export interface LoginForm {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterForm {
  first_name: string
  last_name: string
  email: string
  phone?: string
  password: string
  password_confirmation: string
}

export interface BookingForm {
  property_id: number
  room_id?: number
  check_in: string
  check_out: string
  guests: number
  special_requests?: string
}

export interface ReviewForm {
  rating: number
  cleanliness_rating?: number
  accuracy_rating?: number
  checkin_rating?: number
  communication_rating?: number
  location_rating?: number
  value_rating?: number
  comment?: string
}

// Component prop types
export interface DateRange {
  start: Date | null
  end: Date | null
}

export interface GuestsSelection {
  adults: number
  children: number
  infants: number
}

export interface PriceBreakdown {
  subtotal: number
  service_fee: number
  taxes: number
  discount: number
  total: number
  currency: string
  nights: number
}

// Availability types
export interface Availability {
  date: string
  available: boolean
  price?: number
  min_nights?: number
}

export interface AvailabilityResponse {
  available: boolean
  dates: Availability[]
  total_price?: number
  breakdown?: PriceBreakdown
}

// Error types
export interface ApiError {
  message: string
  errors?: Record<string, string[]>
  status?: number
}

// SEO types
export interface SeoMeta {
  title: string
  description: string
  image?: string
  url?: string
  type?: string
}

// Map types
export interface MapMarker {
  id: number
  position: {
    lat: number
    lng: number
  }
  title: string
  price?: number
  property?: Property
}

// Statistics types
export interface PropertyStats {
  total_bookings: number
  total_revenue: number
  average_rating: number
  occupancy_rate: number
}

// Session types
export interface AuthSession {
  user: User | null
  token: string | null
  isAuthenticated: boolean
}
