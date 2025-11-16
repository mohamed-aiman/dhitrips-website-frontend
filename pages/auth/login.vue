<template>
  <LayoutMainLayout>
    <div class="flex min-h-[80vh] items-center justify-center bg-gray-50 py-12">
      <div class="w-full max-w-md">
        <div class="rounded-lg bg-white p-8 shadow-lg">
          <h1 class="mb-6 text-center text-3xl font-bold text-gray-900">{{ $t('auth.login') }}</h1>

          <form @submit.prevent="handleLogin">
            <div class="space-y-4">
              <Input
                v-model="credentials.email"
                type="email"
                :label="$t('auth.email')"
                required
                autocomplete="email"
                :error="errors.email"
              />

              <Input
                v-model="credentials.password"
                type="password"
                :label="$t('auth.password')"
                required
                autocomplete="current-password"
                :error="errors.password"
              />

              <div class="flex items-center justify-between">
                <label class="flex items-center">
                  <input
                    v-model="credentials.remember"
                    type="checkbox"
                    class="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span class="ml-2 text-sm text-gray-700">{{ $t('auth.rememberMe') }}</span>
                </label>

                <NuxtLink to="/auth/forgot-password" class="text-sm text-primary-600 hover:text-primary-700">
                  {{ $t('auth.forgotPassword') }}
                </NuxtLink>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                block
                :loading="loading"
              >
                {{ $t('auth.login') }}
              </Button>
            </div>
          </form>

          <div class="mt-6">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-300"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="bg-white px-2 text-gray-500">{{ $t('auth.orContinueWith') }}</span>
              </div>
            </div>

            <div class="mt-6 grid grid-cols-2 gap-3">
              <Button variant="secondary" size="md" block disabled>
                <svg class="mr-2 h-5 w-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                {{ $t('auth.google') }}
              </Button>

              <Button variant="secondary" size="md" block disabled>
                <svg class="mr-2 h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {{ $t('auth.facebook') }}
              </Button>
            </div>
          </div>

          <p class="mt-6 text-center text-sm text-gray-600">
            {{ $t('auth.noAccount') }}
            <NuxtLink to="/auth/register" class="font-medium text-primary-600 hover:text-primary-700">
              {{ $t('auth.signup') }}
            </NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </LayoutMainLayout>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'guest',
})

const route = useRoute()
const { login } = useAuth()

const credentials = ref({
  email: '',
  password: '',
  remember: false,
})

const errors = ref<Record<string, string>>({})
const loading = ref(false)

const handleLogin = async () => {
  errors.value = {}
  loading.value = true

  try {
    await login(credentials.value, route.query.returnUrl as string)
  } catch (error: any) {
    const validationErrors = getValidationErrors(error)
    if (validationErrors) {
      Object.entries(validationErrors).forEach(([key, messages]) => {
        errors.value[key] = messages[0]
      })
    } else {
      errors.value.general = getErrorMessage(error)
    }
  } finally {
    loading.value = false
  }
}
</script>
