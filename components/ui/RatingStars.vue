<template>
  <div class="flex items-center gap-1">
    <div class="flex">
      <button
        v-for="star in 5"
        :key="star"
        type="button"
        :disabled="!interactive"
        :class="starClasses(star)"
        @click="handleClick(star)"
        @mouseenter="handleHover(star)"
        @mouseleave="handleHoverEnd"
      >
        <svg
          class="h-5 w-5"
          :class="star <= displayRating ? 'fill-current' : 'fill-none'"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
      </button>
    </div>

    <span v-if="showRating" class="ml-1 text-sm font-medium text-gray-700">
      {{ rating.toFixed(1) }}
    </span>

    <span v-if="count !== undefined" class="ml-1 text-sm text-gray-500">
      ({{ count }})
    </span>
  </div>
</template>

<script setup lang="ts">
interface Props {
  rating: number
  count?: number
  interactive?: boolean
  showRating?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  interactive: false,
  showRating: true,
})

const emit = defineEmits<{
  'update:rating': [value: number]
}>()

const hoverRating = ref(0)

const displayRating = computed(() => {
  return hoverRating.value > 0 ? hoverRating.value : props.rating
})

const starClasses = (star: number) => {
  const base = 'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 rounded'
  const color = star <= displayRating.value ? 'text-yellow-400' : 'text-gray-300'
  const interactive = props.interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'

  return [base, color, interactive].join(' ')
}

const handleClick = (star: number) => {
  if (props.interactive) {
    emit('update:rating', star)
  }
}

const handleHover = (star: number) => {
  if (props.interactive) {
    hoverRating.value = star
  }
}

const handleHoverEnd = () => {
  if (props.interactive) {
    hoverRating.value = 0
  }
}
</script>
