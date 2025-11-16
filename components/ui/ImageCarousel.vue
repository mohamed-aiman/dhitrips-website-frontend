<template>
  <div class="relative">
    <!-- Main image -->
    <div class="relative aspect-video overflow-hidden rounded-lg bg-gray-100">
      <NuxtImg
        v-if="images.length > 0"
        :src="images[currentIndex].url"
        :alt="images[currentIndex].caption || `Image ${currentIndex + 1}`"
        class="h-full w-full object-cover"
        loading="lazy"
      />
      <div v-else class="flex h-full w-full items-center justify-center bg-gray-200">
        <span class="text-gray-400">No images available</span>
      </div>

      <!-- Navigation arrows -->
      <button
        v-if="images.length > 1"
        type="button"
        class="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        @click="previous"
      >
        <svg class="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        v-if="images.length > 1"
        type="button"
        class="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        @click="next"
      >
        <svg class="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <!-- Counter -->
      <div v-if="images.length > 1" class="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 text-sm text-white">
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>
    </div>

    <!-- Thumbnails -->
    <div v-if="showThumbnails && images.length > 1" class="mt-4 grid grid-cols-6 gap-2">
      <button
        v-for="(image, index) in images.slice(0, 6)"
        :key="image.id"
        type="button"
        :class="thumbnailClasses(index)"
        @click="currentIndex = index"
      >
        <NuxtImg
          :src="image.url"
          :alt="image.caption || `Thumbnail ${index + 1}`"
          class="h-full w-full object-cover"
          loading="lazy"
        />
      </button>
    </div>

    <!-- Dots indicator -->
    <div v-else-if="images.length > 1" class="mt-4 flex justify-center gap-2">
      <button
        v-for="(_, index) in images"
        :key="index"
        type="button"
        :class="dotClasses(index)"
        @click="currentIndex = index"
      >
        <span class="sr-only">Go to image {{ index + 1 }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropertyImage } from '~/types'

interface Props {
  images: PropertyImage[]
  showThumbnails?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showThumbnails: false,
})

const currentIndex = ref(0)

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

const previous = () => {
  currentIndex.value = (currentIndex.value - 1 + props.images.length) % props.images.length
}

const thumbnailClasses = (index: number) => {
  const base = 'aspect-square overflow-hidden rounded-lg border-2 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500'
  const active = index === currentIndex.value ? 'border-primary-600' : 'border-transparent hover:border-gray-300'

  return [base, active].join(' ')
}

const dotClasses = (index: number) => {
  const base = 'h-2 w-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary-500'
  const active = index === currentIndex.value ? 'bg-primary-600 w-6' : 'bg-gray-300 hover:bg-gray-400'

  return [base, active].join(' ')
}

// Keyboard navigation
onMounted(() => {
  const handleKeydown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      previous()
    } else if (event.key === 'ArrowRight') {
      next()
    }
  }

  window.addEventListener('keydown', handleKeydown)

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })
})
</script>
