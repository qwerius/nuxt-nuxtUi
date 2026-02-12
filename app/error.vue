<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const handleError = () => {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <UPageCard class="max-w-md w-full text-center space-y-4">
      <div class="text-6xl font-bold text-primary">
        {{ error.statusCode || 404 }}
      </div>

      <h1 class="text-xl font-semibold">
        {{ error.statusCode === 404 ? 'Page Not Found' : 'Something went wrong' }}
      </h1>

      <p class="text-muted">
        {{ error.message || 'The page you are looking for does not exist.' }}
      </p>

      <div class="flex justify-center gap-3 pt-4">
        <UButton color="primary" @click="handleError">
          Back to Home
        </UButton>

        <UButton variant="ghost" @click="$router.back()">
          Go Back
        </UButton>
      </div>
    </UPageCard>
  </div>
</template>
