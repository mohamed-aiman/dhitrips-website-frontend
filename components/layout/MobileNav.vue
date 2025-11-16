<template>
  <Transition name="mobile-nav">
    <div class="fixed inset-0 z-50 bg-white md:hidden">
      <div class="flex h-full flex-col">
        <!-- Header -->
        <div class="flex items-center justify-between border-b border-gray-200 px-4 py-4">
          <span class="text-lg font-semibold">Menu</span>
          <button
            type="button"
            class="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
            @click="emit('close')"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Content -->
        <div class="flex-1 overflow-y-auto px-4 py-6">
          <!-- User Info (if authenticated) -->
          <div v-if="isAuthenticated" class="mb-6 rounded-lg bg-gray-100 p-4">
            <div class="flex items-center space-x-3">
              <div class="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-lg font-semibold text-white">
                {{ initials }}
              </div>
              <div>
                <p class="font-medium text-gray-900">{{ fullName }}</p>
                <p class="text-sm text-gray-500">{{ user?.email }}</p>
              </div>
            </div>
          </div>

          <!-- Navigation Links -->
          <nav class="space-y-2">
            <NuxtLink
              to="/search"
              class="block rounded-lg px-4 py-3 text-gray-900 hover:bg-gray-100"
              @click="emit('close')"
            >
              {{ $t('nav.search') }}
            </NuxtLink>

            <template v-if="isAuthenticated">
              <NuxtLink
                to="/account"
                class="block rounded-lg px-4 py-3 text-gray-900 hover:bg-gray-100"
                @click="emit('close')"
              >
                {{ $t('nav.account') }}
              </NuxtLink>
              <NuxtLink
                to="/account/bookings"
                class="block rounded-lg px-4 py-3 text-gray-900 hover:bg-gray-100"
                @click="emit('close')"
              >
                {{ $t('nav.bookings') }}
              </NuxtLink>
              <NuxtLink
                to="/account/favorites"
                class="block rounded-lg px-4 py-3 text-gray-900 hover:bg-gray-100"
                @click="emit('close')"
              >
                {{ $t('nav.favorites') }}
              </NuxtLink>
            </template>

            <div class="border-t border-gray-200 my-4"></div>

            <!-- Language Selection -->
            <div class="px-4 py-2">
              <p class="mb-2 text-sm font-medium text-gray-700">{{ $t('nav.language') }}</p>
              <div class="space-y-1">
                <button
                  v-for="locale in availableLocales"
                  :key="locale.code"
                  type="button"
                  :class="languageButtonClasses(locale.code)"
                  @click="handleSetLocale(locale.code)"
                >
                  {{ locale.name }}
                </button>
              </div>
            </div>

            <div class="border-t border-gray-200 my-4"></div>

            <!-- Auth Actions -->
            <template v-if="isAuthenticated">
              <button
                type="button"
                class="block w-full rounded-lg px-4 py-3 text-left text-red-600 hover:bg-red-50"
                @click="handleLogout"
              >
                {{ $t('nav.logout') }}
              </button>
            </template>
            <template v-else>
              <NuxtLink
                to="/auth/login"
                class="block w-full"
                @click="emit('close')"
              >
                <Button variant="secondary" size="md" block>{{ $t('nav.login') }}</Button>
              </NuxtLink>
              <NuxtLink
                to="/auth/register"
                class="block w-full"
                @click="emit('close')"
              >
                <Button variant="primary" size="md" block>{{ $t('nav.signup') }}</Button>
              </NuxtLink>
            </template>
          </nav>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  close: []
}>()

const { isAuthenticated, user, fullName, initials, logout } = useAuth()
const { locale: currentLocale, setLocale, locales } = useI18n()

const availableLocales = computed(() => locales.value)

const languageButtonClasses = (locale: string) => {
  const base = 'block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors'
  const active = locale === currentLocale.value
    ? 'bg-primary-100 text-primary-900 font-medium'
    : 'text-gray-700 hover:bg-gray-100'

  return [base, active].join(' ')
}

const handleSetLocale = (locale: string) => {
  setLocale(locale)
}

const handleLogout = async () => {
  emit('close')
  await logout()
}
</script>

<style scoped>
.mobile-nav-enter-active,
.mobile-nav-leave-active {
  transition: transform 0.3s ease;
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  transform: translateX(-100%);
}
</style>
