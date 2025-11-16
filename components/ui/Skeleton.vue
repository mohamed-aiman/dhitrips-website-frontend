<template>
  <div :class="skeletonClasses"></div>
</template>

<script setup lang="ts">
type SkeletonVariant = 'text' | 'circular' | 'rectangular'

interface Props {
  variant?: SkeletonVariant
  width?: string
  height?: string
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'text',
  width: '100%',
  height: 'auto',
})

const skeletonClasses = computed(() => {
  const base = 'skeleton animate-shimmer bg-gray-200'

  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  }

  return [base, variants[props.variant], props.className].filter(Boolean).join(' ')
})
</script>

<style>
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.skeleton {
  background-image: linear-gradient(
    90deg,
    #f3f4f6 0px,
    #e5e7eb 40px,
    #f3f4f6 80px
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
</style>
