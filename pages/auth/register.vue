<template>
  <LayoutMainLayout>
    <div class="flex min-h-[80vh] items-center justify-center bg-gray-50 py-12">
      <div class="w-full max-w-md">
        <div class="rounded-lg bg-white p-8 shadow-lg">
          <h1 class="mb-6 text-center text-3xl font-bold text-gray-900">{{ $t('auth.signup') }}</h1>

          <form @submit.prevent="handleRegister">
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <Input
                  v-model="credentials.first_name"
                  type="text"
                  :label="$t('auth.firstName')"
                  required
                  :error="errors.first_name"
                />

                <Input
                  v-model="credentials.last_name"
                  type="text"
                  :label="$t('auth.lastName')"
                  required
                  :error="errors.last_name"
                />
              </div>

              <Input
                v-model="credentials.email"
                type="email"
                :label="$t('auth.email')"
                required
                autocomplete="email"
                :error="errors.email"
              />

              <Input
                v-model="credentials.phone"
                type="tel"
                :label="$t('auth.phone')"
                :error="errors.phone"
              />

              <Input
                v-model="credentials.password"
                type="password"
                :label="$t('auth.password')"
                required
                autocomplete="new-password"
                :error="errors.password"
              />

              <Input
                v-model="credentials.password_confirmation"
                type="password"
                :label="$t('auth.confirmPassword')"
                required
                autocomplete="new-password"
                :error="errors.password_confirmation"
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                block
                :loading="loading"
              >
                {{ $t('auth.signup') }}
              </Button>
            </div>
          </form>

          <p class="mt-6 text-center text-sm text-gray-600">
            {{ $t('auth.hasAccount') }}
            <NuxtLink to="/auth/login" class="font-medium text-primary-600 hover:text-primary-700">
              {{ $t('auth.login') }}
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
const { register } = useAuth()

const credentials = ref({
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: '',
})

const errors = ref<Record<string, string>>({})
const loading = ref(false)

const handleRegister = async () => {
  errors.value = {}
  loading.value = true

  try {
    await register(credentials.value, route.query.returnUrl as string)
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
