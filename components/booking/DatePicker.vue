<template>
  <div class="space-y-4">
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <!-- Check-in -->
      <div>
        <label class="mb-1 block text-sm font-medium text-gray-700">
          {{ $t('property.checkIn') }}
        </label>
        <input
          v-model="checkInDate"
          type="date"
          :min="minDate"
          class="input"
          @change="handleCheckInChange"
        />
      </div>

      <!-- Check-out -->
      <div>
        <label class="mb-1 block text-sm font-medium text-gray-700">
          {{ $t('property.checkOut') }}
        </label>
        <input
          v-model="checkOutDate"
          type="date"
          :min="minCheckOutDate"
          class="input"
          :disabled="!checkInDate"
          @change="handleCheckOutChange"
        />
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="text-sm text-red-600">{{ error }}</p>

    <!-- Nights display -->
    <p v-if="nights > 0" class="text-sm text-gray-600">
      {{ nights }} {{ $t('booking.nights', nights) }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { format, addDays } from 'date-fns'

interface Props {
  checkIn?: string
  checkOut?: string
  minNights?: number
}

const props = withDefaults(defineProps<Props>(), {
  minNights: 1,
})

const emit = defineEmits<{
  'update:checkIn': [value: string]
  'update:checkOut': [value: string]
}>()

const checkInDate = ref(props.checkIn || '')
const checkOutDate = ref(props.checkOut || '')
const error = ref('')

const minDate = computed(() => format(new Date(), 'yyyy-MM-dd'))

const minCheckOutDate = computed(() => {
  if (!checkInDate.value) return minDate.value
  const checkIn = new Date(checkInDate.value)
  return format(addDays(checkIn, props.minNights), 'yyyy-MM-dd')
})

const nights = computed(() => {
  if (!checkInDate.value || !checkOutDate.value) return 0
  return getNights(checkInDate.value, checkOutDate.value)
})

const handleCheckInChange = () => {
  error.value = ''

  // Reset check-out if it's before the new minimum
  if (checkOutDate.value && checkOutDate.value < minCheckOutDate.value) {
    checkOutDate.value = ''
  }

  emit('update:checkIn', checkInDate.value)
}

const handleCheckOutChange = () => {
  error.value = ''

  if (nights.value < props.minNights) {
    error.value = `Minimum stay is ${props.minNights} night${props.minNights > 1 ? 's' : ''}`
    return
  }

  emit('update:checkOut', checkOutDate.value)
}

watch(() => props.checkIn, (newVal) => {
  checkInDate.value = newVal || ''
})

watch(() => props.checkOut, (newVal) => {
  checkOutDate.value = newVal || ''
})
</script>
