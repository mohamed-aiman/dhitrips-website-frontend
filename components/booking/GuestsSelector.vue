<template>
  <div>
    <label class="mb-1 block text-sm font-medium text-gray-700">
      {{ $t('property.guests') }}
    </label>

    <button
      type="button"
      class="input flex w-full items-center justify-between"
      @click="toggleDropdown"
    >
      <span>{{ guestsSummary }}</span>
      <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <!-- Dropdown -->
    <div v-if="showDropdown" class="dropdown-menu mt-2 w-full p-4">
      <!-- Adults -->
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="font-medium text-gray-900">Adults</p>
          <p class="text-sm text-gray-500">Age 13+</p>
        </div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50"
            :disabled="localGuests.adults <= 1"
            @click="decrementAdults"
          >
            -
          </button>
          <span class="w-8 text-center font-medium">{{ localGuests.adults }}</span>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50"
            :disabled="totalGuests >= maxGuests"
            @click="incrementAdults"
          >
            +
          </button>
        </div>
      </div>

      <!-- Children -->
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="font-medium text-gray-900">Children</p>
          <p class="text-sm text-gray-500">Age 2-12</p>
        </div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50"
            :disabled="localGuests.children <= 0"
            @click="decrementChildren"
          >
            -
          </button>
          <span class="w-8 text-center font-medium">{{ localGuests.children }}</span>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50"
            :disabled="totalGuests >= maxGuests"
            @click="incrementChildren"
          >
            +
          </button>
        </div>
      </div>

      <!-- Infants -->
      <div class="mb-4 flex items-center justify-between">
        <div>
          <p class="font-medium text-gray-900">Infants</p>
          <p class="text-sm text-gray-500">Under 2</p>
        </div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 hover:border-gray-400 disabled:opacity-50"
            :disabled="localGuests.infants <= 0"
            @click="decrementInfants"
          >
            -
          </button>
          <span class="w-8 text-center font-medium">{{ localGuests.infants }}</span>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 hover:border-gray-400"
            @click="incrementInfants"
          >
            +
          </button>
        </div>
      </div>

      <Button variant="primary" size="sm" block @click="applyGuests">
        {{ $t('common.apply') }}
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GuestsSelection } from '~/types'

interface Props {
  modelValue: GuestsSelection
  maxGuests?: number
}

const props = withDefaults(defineProps<Props>(), {
  maxGuests: 16,
})

const emit = defineEmits<{
  'update:modelValue': [value: GuestsSelection]
}>()

const showDropdown = ref(false)
const localGuests = ref<GuestsSelection>({ ...props.modelValue })

const totalGuests = computed(() => localGuests.value.adults + localGuests.value.children)

const guestsSummary = computed(() => {
  return formatGuests(localGuests.value.adults, localGuests.value.children, localGuests.value.infants)
})

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const incrementAdults = () => {
  if (totalGuests.value < props.maxGuests) {
    localGuests.value.adults++
  }
}

const decrementAdults = () => {
  if (localGuests.value.adults > 1) {
    localGuests.value.adults--
  }
}

const incrementChildren = () => {
  if (totalGuests.value < props.maxGuests) {
    localGuests.value.children++
  }
}

const decrementChildren = () => {
  if (localGuests.value.children > 0) {
    localGuests.value.children--
  }
}

const incrementInfants = () => {
  localGuests.value.infants++
}

const decrementInfants = () => {
  if (localGuests.value.infants > 0) {
    localGuests.value.infants--
  }
}

const applyGuests = () => {
  emit('update:modelValue', { ...localGuests.value })
  showDropdown.value = false
}

// Close dropdown when clicking outside
onMounted(() => {
  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement
    if (!target.closest('.dropdown-menu') && !target.closest('button')) {
      showDropdown.value = false
    }
  }

  document.addEventListener('click', handleClickOutside)

  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
  })
})
</script>
