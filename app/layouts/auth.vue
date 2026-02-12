<template>
  <div class="h-screen flex items-center justify-center px-4">
    

    <UPageCard
      variant="subtle"
      class="max-w-sm w-full"
    >
      <slot />
    </UPageCard>
    <UButton
      icon="i-lucide-chevron-left"
      to="/"
      size="xl"
      color="neutral"
      variant="subtle"
      class="absolute right-8 bottom-8 rounded-full z-10"
    />
  </div>
</template>
