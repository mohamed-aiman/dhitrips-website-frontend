<template>
  <LayoutMainLayout>
    <div class="bg-gray-50 py-12">
      <div class="container-custom">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">{{ $t('account.profile') }}</h1>
        </div>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <!-- Sidebar -->
          <aside class="lg:col-span-1">
            <nav class="space-y-1 rounded-lg bg-white p-4 shadow">
              <NuxtLink
                to="/account"
                exact-active-class="bg-primary-50 text-primary-700"
                class="block rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-100"
              >
                {{ $t('account.profile') }}
              </NuxtLink>
              <NuxtLink
                to="/account/bookings"
                active-class="bg-primary-50 text-primary-700"
                class="block rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-100"
              >
                {{ $t('account.bookings') }}
              </NuxtLink>
              <NuxtLink
                to="/account/favorites"
                active-class="bg-primary-50 text-primary-700"
                class="block rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-100"
              >
                {{ $t('account.favorites') }}
              </NuxtLink>
            </nav>
          </aside>

          <!-- Main Content -->
          <main class="lg:col-span-2">
            <div class="rounded-lg bg-white p-8 shadow">
              <h2 class="mb-6 text-xl font-semibold text-gray-900">{{ $t('account.personalInfo') }}</h2>

              <form @submit.prevent="handleUpdate">
                <div class="space-y-4">
                  <div class="grid grid-cols-2 gap-4">
                    <Input
                      v-model="formData.first_name"
                      :label="$t('auth.firstName')"
                      required
                    />
                    <Input
                      v-model="formData.last_name"
                      :label="$t('auth.lastName')"
                      required
                    />
                  </div>

                  <Input
                    v-model="formData.email"
                    type="email"
                    :label="$t('auth.email')"
                    required
                  />

                  <Input
                    v-model="formData.phone"
                    type="tel"
                    :label="$t('auth.phone')"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    :loading="loading"
                  >
                    {{ $t('account.updateProfile') }}
                  </Button>
                </div>
              </form>
            </div>
          </main>
        </div>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const authStore = useAuthStore()
const loading = ref(false)

const formData = ref({
  first_name: authStore.user?.first_name || '',
  last_name: authStore.user?.last_name || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
})

const handleUpdate = async () => {
  loading.value = true
  try {
    await authStore.updateProfile(formData.value)
    alert('Profile updated successfully!')
  } catch (error) {
    alert('Failed to update profile')
  } finally {
    loading.value = false
  }
}
</script>
