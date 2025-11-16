<template>
  <header class="sticky top-0 z-40 w-full bg-white shadow-sm">
    <nav class="container-custom">
      <div class="flex h-16 items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center">
          <NuxtLink to="/" class="flex items-center space-x-2">
            <svg class="h-8 w-8 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span class="text-xl font-bold text-gray-900">Dhitrips</span>
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden items-center space-x-8 md:flex">
          <NuxtLink to="/search" class="text-gray-700 hover:text-primary-600 transition-colors">
            {{ $t('nav.search') }}
          </NuxtLink>

          <template v-if="isAuthenticated">
            <NuxtLink to="/account/bookings" class="text-gray-700 hover:text-primary-600 transition-colors">
              {{ $t('nav.bookings') }}
            </NuxtLink>
            <NuxtLink to="/account/favorites" class="text-gray-700 hover:text-primary-600 transition-colors">
              {{ $t('nav.favorites') }}
            </NuxtLink>
          </template>
        </div>

        <!-- Right Side -->
        <div class="flex items-center space-x-4">
          <!-- Language Selector -->
          <div class="relative hidden md:block">
            <button
              type="button"
              class="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors"
              @click="toggleLanguageMenu"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
              <span class="text-sm font-medium">{{ currentLocale.toUpperCase() }}</span>
            </button>

            <div v-if="showLanguageMenu" class="dropdown-menu absolute right-0 w-32">
              <button
                v-for="locale in availableLocales"
                :key="locale.code"
                type="button"
                class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                @click="setLocale(locale.code)"
              >
                {{ locale.name }}
              </button>
            </div>
          </div>

          <!-- User Menu -->
          <div v-if="isAuthenticated" class="relative">
            <button
              type="button"
              class="flex items-center space-x-2 rounded-full bg-gray-100 px-3 py-2 hover:bg-gray-200 transition-colors"
              @click="toggleUserMenu"
            >
              <svg class="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <div class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-sm font-semibold text-white">
                {{ initials }}
              </div>
            </button>

            <div v-if="showUserMenu" class="dropdown-menu absolute right-0 w-48">
              <div class="border-b border-gray-200 px-4 py-3">
                <p class="text-sm font-medium text-gray-900">{{ fullName }}</p>
                <p class="text-xs text-gray-500">{{ user?.email }}</p>
              </div>
              <NuxtLink to="/account" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="closeUserMenu">
                {{ $t('nav.account') }}
              </NuxtLink>
              <NuxtLink to="/account/bookings" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="closeUserMenu">
                {{ $t('nav.bookings') }}
              </NuxtLink>
              <NuxtLink to="/account/favorites" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" @click="closeUserMenu">
                {{ $t('nav.favorites') }}
              </NuxtLink>
              <button
                type="button"
                class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                @click="handleLogout"
              >
                {{ $t('nav.logout') }}
              </button>
            </div>
          </div>

          <!-- Auth Buttons -->
          <template v-else>
            <NuxtLink to="/auth/login" class="hidden md:block">
              <Button variant="secondary" size="sm">{{ $t('nav.login') }}</Button>
            </NuxtLink>
            <NuxtLink to="/auth/register" class="hidden md:block">
              <Button variant="primary" size="sm">{{ $t('nav.signup') }}</Button>
            </NuxtLink>
          </template>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            class="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            @click="toggleMobileMenu"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!showMobileMenu" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <LayoutMobileNav v-if="showMobileMenu" @close="closeMobileMenu" />
  </header>
</template>

<script setup lang="ts">
const { isAuthenticated, user, fullName, initials, logout } = useAuth()
const { locale: currentLocale, setLocale, locales } = useI18n()

const showUserMenu = ref(false)
const showLanguageMenu = ref(false)
const showMobileMenu = ref(false)

const availableLocales = computed(() => locales.value)

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
  showLanguageMenu.value = false
}

const closeUserMenu = () => {
  showUserMenu.value = false
}

const toggleLanguageMenu = () => {
  showLanguageMenu.value = !showLanguageMenu.value
  showUserMenu.value = false
}

const toggleMobileMenu = () => {
  showMobileMenu.value = !showMobileMenu.value
}

const closeMobileMenu = () => {
  showMobileMenu.value = false
}

const handleLogout = async () => {
  closeUserMenu()
  await logout()
}

// Close menus when clicking outside
onMounted(() => {
  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as HTMLElement
    if (!target.closest('.relative')) {
      showUserMenu.value = false
      showLanguageMenu.value = false
    }
  }

  document.addEventListener('click', handleClickOutside)

  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
  })
})
</script>
