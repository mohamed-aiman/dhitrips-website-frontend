<template>
  <div class="rounded-lg border border-gray-200 bg-white p-6">
    <h3 class="mb-4 text-lg font-semibold text-gray-900">{{ $t('booking.priceBreakdown') }}</h3>

    <div class="space-y-3">
      <!-- Subtotal -->
      <div class="flex items-center justify-between text-gray-700">
        <span>{{ formatCurrency(breakdown.subtotal / breakdown.nights, breakdown.currency) }} x {{ breakdown.nights }} {{ $t('booking.nights', breakdown.nights) }}</span>
        <span>{{ formatCurrency(breakdown.subtotal, breakdown.currency) }}</span>
      </div>

      <!-- Service Fee -->
      <div class="flex items-center justify-between text-gray-700">
        <span>{{ $t('booking.serviceFee') }}</span>
        <span>{{ formatCurrency(breakdown.service_fee, breakdown.currency) }}</span>
      </div>

      <!-- Taxes -->
      <div class="flex items-center justify-between text-gray-700">
        <span>{{ $t('booking.taxes') }}</span>
        <span>{{ formatCurrency(breakdown.taxes, breakdown.currency) }}</span>
      </div>

      <!-- Discount -->
      <div v-if="breakdown.discount > 0" class="flex items-center justify-between text-green-600">
        <span>{{ $t('booking.discount') }}</span>
        <span>-{{ formatCurrency(breakdown.discount, breakdown.currency) }}</span>
      </div>

      <div class="divider"></div>

      <!-- Total -->
      <div class="flex items-center justify-between text-lg font-semibold text-gray-900">
        <span>{{ $t('booking.total') }}</span>
        <span>{{ formatCurrency(breakdown.total, breakdown.currency) }}</span>
      </div>
    </div>

    <p v-if="showCancellation" class="mt-4 text-xs text-gray-500">
      {{ $t('booking.cancellationPolicy') }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { PriceBreakdown as PriceBreakdownType } from '~/types'

interface Props {
  breakdown: PriceBreakdownType
  showCancellation?: boolean
}

withDefaults(defineProps<Props>(), {
  showCancellation: true,
})
</script>
