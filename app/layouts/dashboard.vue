<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const toast = useToast()

const open = ref(false)

const links = [[{
  label: 'Home',
  icon: 'i-lucide-house',
  to: '/dashboard',
  onSelect: () => {
    open.value = false
    
  }
}, {
  label: 'Inbox',
  icon: 'i-lucide-inbox',
  to: '/inbox',
  badge: '4',
  onSelect: () => {
    open.value = false
  }
},
{
  label: 'Peta',
  icon: 'i-lucide-map',
  to: '/peta',
  onSelect: () => {
    open.value = false
  }
},
 {
  label: 'Customers',
  icon: 'i-lucide-users',
  to: '/customers',
  onSelect: () => {
    open.value = false
  }
}, {
  label: 'Settings',
  to: '/settings',
  icon: 'i-lucide-settings',
  defaultOpen: false,
  type: 'trigger',

  children: [{
    label: 'General',
    to: '/settings',

    exact: true,
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Members',
    to: '/settings/members',

    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Notifications',
    to: '/settings/notifications',
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Security',
    to: '/settings/security',
    onSelect: () => {
      open.value = false
    }
  }]
}], [{
  label: 'Feedback',
  icon: 'i-lucide-message-circle',
  to: 'https://github.com/nuxt-ui-templates/dashboard',
  target: '_blank'
}, {
  label: 'Help & Support',
  icon: 'i-lucide-info',
  to: 'https://github.com/nuxt-ui-templates/dashboard',
  target: '_blank'
}]] satisfies NavigationMenuItem[][]

const groups = computed(() => [{
  id: 'links',
  label: 'Go to',
  items: links.flat()
}, {
  id: 'code',
  label: 'Code',
  items: [{
    id: 'source',
    label: 'View page source',
    icon: 'i-simple-icons-github',
    to: `https://github.com/nuxt-ui-templates/dashboard/blob/main/app/pages${route.path === '/' ? '/index' : route.path}.vue`,
    target: '_blank'
  }]
}])

onMounted(() => {
  const cookie = useCookie('cookie-consent')

  if (cookie.value === 'accepted') return

  const TOAST_ID = 'cookie-consent'

  const exists = toast.toasts.value.some(
    t => t.id === TOAST_ID
  )

  if (exists) return

  toast.add({
    id: TOAST_ID,
    title: 'We use first-party cookies to enhance your experience on our website.',
    class: 'bg-primary',
    duration: 0,
    close: false,
    actions: [
      {
        label: 'Accept',
        color: 'neutral',
        variant: 'outline',
        onClick: () => {
          cookie.value = 'accepted'
          toast.remove(TOAST_ID)
        }
      },
      {
        label: 'Opt out',
        color: 'neutral',
        variant: 'ghost',
        onClick: () => {
          toast.remove(TOAST_ID)
        }
      }
    ]
  })
})
</script>

<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar id="default" v-model:open="open" class="" collapsible resizable
      :ui="{ footer: 'lg:border-t lg:border-default' }" toggle-side="right">
      <template #header="{ collapsed }">

        <NuxtLink to="/" class="block">
          <AppLogoKecil v-if="collapsed" class="pl-1 h-6 w-auto cursor-pointer" />
          <AppLogo v-else class="pl-2 h-6 w-auto cursor-pointer" />
        </NuxtLink>
       
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton :collapsed="collapsed" class="bg-white ring-default dark:bg-neutral-500/50" />
<div class="space-y-20">
        <UNavigationMenu color="primary" :collapsed="collapsed" :items="links[0]" orientation="vertical" tooltip popover variant="pill" :highlight="false" :ui="{
         
          item: 'bg-white hover:bg-elevated   rounded-md  dark:bg-elevated   dark:hover:bg-accented/80 hover:border-none ', // Pill style untuk item
          
        }" />
</div>

        <UNavigationMenu :collapsed="collapsed" :items="links[1]" orientation="vertical" tooltip class="mt-auto" 
        :ui="{
         
          item: '  border border-default dark:border dark:border-accented/30 rounded-md bg-elevated dark:bg-elevated  hover:bg-accented/80 ', // Pill style untuk item
          
        }"
        />
      </template>

      <template #footer="{ collapsed }" class="bg-primary">
        Copyright © 2026
      </template>
    </UDashboardSidebar>

    <UDashboardSearch :groups="groups" />

    <slot />

    
  </UDashboardGroup>
</template>

