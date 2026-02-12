<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import type { NavigationMenuItem } from '@nuxt/ui'
import { useAuthStore } from '~/stores/api/auth'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const { header } = useAppConfig()
const token = useCookie('token')
const isLoggedIn = computed(() => !!token.value)
const route = useRoute()
const authStore = useAuthStore()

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
  }

])


</script>

<template>
  <UHeader :to="header?.to || '/'">


    <template v-if="header?.logo?.dark || header?.logo?.light || header?.title" #title>
      <UColorModeImage v-if="header?.logo?.dark || header?.logo?.light" :light="header?.logo?.light!"
        :dark="header?.logo?.dark!" :alt="header?.logo?.alt" class="h-6 w-auto shrink-0" />

      <span v-else-if="header?.title">
        {{ header.title }}
      </span>
    </template>

    <template v-else #left>
      <NuxtLink :to="header?.to || '/'">
        <AppLogo class="w-auto h-6 shrink-0" />
      </NuxtLink>
    </template>

    <template #right>
      <UContentSearchButton v-if="header?.search" />
      <UColorModeButton v-if="header?.colorMode" />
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
      <UContentNavigation highlight :navigation="navigation" type="single" :collapsible="false" :default-open="false" />
    </template>

    <ClientOnly>
      <UNavigationMenu :items="staticItems" variant="link">
        <template v-slot:item="{ item }">
          <div class="flex items-center">
            <!-- Mobile: Hidden Icon, PC: Visible Icon -->
            <span class="hidden sm:block">
              <i :class="item.icon"></i>
            </span>
            <span class="ml-2">{{ item.label }}</span>
          </div>
        </template>
      </UNavigationMenu>
    </ClientOnly>

  </UHeader>
</template>