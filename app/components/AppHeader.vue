<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import { en, id, fr } from '@nuxt/ui/locale'
import { useAuthStore } from '~/stores/api/auth'

const route = useRoute()
const authStore = useAuthStore()
const accessToken = useCookie('access_token')
const staticItems = computed(() => [
  {
    label: 'Home',
    to: '/',
    icon: 'i-lucide-home',
    active: route.path === '/'
  },
  {
    label: 'Docs',
    to: '/docs',
    icon: 'i-lucide-book-open',
    active: route.path.startsWith('/docs')
  },
  {
    label: 'Project',
    to: '',
    icon: 'i-lucide-folder-root',

  },
])

const isLoggedIn = computed(() => !!accessToken.value)

const isDashboardActive = computed(() =>
  route.path.startsWith('/dashboard')
)

const isLoginActive = computed(() =>
  route.path === '/login'
)

</script>

<template>
  <UHeader mode="drawer">
    <template #title>
      <AppLogo class="h-6 w-auto" />
    </template>
    <ClientOnly>
      <UNavigationMenu :items="staticItems" variant="link">
        <template v-slot:item="{ item }">
          <div class="flex items-center">
            <span class="hidden sm:block">
              <i :class="item.icon"></i>
            </span>
            <span class="ml-2">{{ item.label }}</span>
          </div>
        </template>
      </UNavigationMenu>
    </ClientOnly>

    <template #right>
      <UColorModeButton />
    
        <UButton
  :to="isLoggedIn ? '/dashboard' : '/login'"
  :icon="isLoggedIn ? 'i-lucide-layout-dashboard' : 'i-lucide-log-in'"
  variant="ghost"
  color="neutral"
  class="font-medium"
  :class="isLoggedIn && route.path.startsWith('/dashboard')
    ? 'text-highlighted bg-muted/50'
    : 'text-muted hover:text-highlighted'"
>
  {{ isLoggedIn ? 'Dashboard' : 'Login' }}
</UButton>
    </template>
    <template #body>
      <div class="grid grid-cols-2 gap-4 -mx-2.5">
        <!-- Kolom 1 -->
        <UNavigationMenu :items="staticItems.slice(0, Math.ceil(staticItems.length / 2))" orientation="vertical" />
        <!-- Kolom 2 -->
        <UNavigationMenu :items="staticItems.slice(Math.ceil(staticItems.length / 2))" orientation="vertical" />
      </div>
    </template>

  </UHeader>
</template>
