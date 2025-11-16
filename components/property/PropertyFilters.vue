<template>
  <div class="space-y-6">
    <h3 class="text-lg font-semibold">{{ $t('search.filters') }}</h3>

    <!-- Price Range -->
    <div>
      <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('search.priceRange') }}</label>
      <div class="flex items-center gap-4">
        <Input
          v-model="localFilters.min_price"
          type="number"
          placeholder="Min"
          @update:model-value="debouncedUpdate"
        />
        <span>-</span>
        <Input
          v-model="localFilters.max_price"
          type="number"
          placeholder="Max"
          @update:model-value="debouncedUpdate"
        />
      </div>
    </div>

    <!-- Property Type -->
    <div>
      <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('search.propertyType') }}</label>
      <div class="space-y-2">
        <label v-for="type in propertyTypes" :key="type.value" class="flex items-center">
          <input
            v-model="localFilters.property_type"
            type="checkbox"
            :value="type.value"
            class="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            @change="handleUpdate"
          />
          <span class="ml-2 text-sm text-gray-700">{{ type.label }}</span>
        </label>
      </div>
    </div>

    <!-- Bedrooms -->
    <div>
      <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('search.bedrooms') }}</label>
      <Input
        v-model="localFilters.bedrooms"
        type="number"
        min="0"
        @update:model-value="debouncedUpdate"
      />
    </div>

    <!-- Rating -->
    <div>
      <label class="mb-2 block text-sm font-medium text-gray-700">{{ $t('search.rating') }}</label>
      <select
        v-model="localFilters.min_rating"
        class="input"
        @change="handleUpdate"
      >
        <option :value="undefined">Any</option>
        <option :value="3">3+ Stars</option>
        <option :value="4">4+ Stars</option>
        <option :value="4.5">4.5+ Stars</option>
      </select>
    </div>

    <!-- Action Buttons -->
    <div class="flex gap-2">
      <Button variant="secondary" size="sm" block @click="handleClear">
        {{ $t('common.clear') }}
      </Button>
      <Button variant="primary" size="sm" block @click="handleApply">
        {{ $t('common.apply') }}
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SearchFilters } from '~/types'
import { useDebounceFn } from '@vueuse/core'

interface Props {
  modelValue: SearchFilters
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [filters: SearchFilters]
  apply: []
}>()

const localFilters = ref<SearchFilters>({ ...props.modelValue })

const propertyTypes = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'house', label: 'House' },
  { value: 'villa', label: 'Villa' },
  { value: 'condo', label: 'Condo' },
  { value: 'cabin', label: 'Cabin' },
]

const handleUpdate = () => {
  emit('update:modelValue', { ...localFilters.value })
}

const debouncedUpdate = useDebounceFn(() => {
  handleUpdate()
}, 500)

const handleClear = () => {
  localFilters.value = {
    page: 1,
    per_page: 12,
    sort: 'recommended',
  }
  handleUpdate()
}

const handleApply = () => {
  emit('apply')
}

watch(() => props.modelValue, (newFilters) => {
  localFilters.value = { ...newFilters }
}, { deep: true })
</script>
