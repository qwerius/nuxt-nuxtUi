<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const route = useRoute()
const rawNavigation = inject<Ref<ContentNavigationItem[]>>('navigation')

// Fungsi rekursif untuk membuka hanya node yang path-nya match route
const navigation = computed(() => {
  if (!rawNavigation?.value) return []

  const setOpen = (items: ContentNavigationItem[]): ContentNavigationItem[] =>
    items.map(item => {
      const path = typeof item._path === 'string' ? item._path : ''

      // children node
      const children = item.children ? setOpen(item.children) : undefined

      // buka hanya jika route.path match
      const isActive = path && route.path.startsWith(path)
      return {
        ...item,
        open: isActive,
        children
      }
    })

  return setOpen(rawNavigation.value)
})

</script>

<template>
  <div class="flex flex-col min-h-screen">
    <AppHeaderDocs/>
     <UPageHero  
 description="Project pengembangan web app fullstack Golang Python TypeScript"
 headline="New release" >
 <template #title>
    FullStack & <span class='bedawarna'>Go Python Nuxt</span>
  </template>
      <template #top>
        <HeroBackground />
       
      </template>      
    </UPageHero>

   <UContainer class="border-b border-default"></UContainer>
    <UContainer>
      
    <UPage>
      
      <template #left>
        <UPageAside>
          <UContentNavigation
            highlight
            :navigation="navigation"
             type="multiple"
             :collapsible="true"          
                      
          />
        </UPageAside>
      </template>

      <slot />

    </UPage>
  </UContainer>
  </div>
</template>
<style scoped>
/* Styling untuk bagian Inovasi Teknologi */
.bedawarna {
  color: var(--ui-primary); /* Ganti dengan warna yang kamu inginkan */
  font-weight: bold; /* Opsional, jika ingin lebih tebal */
}
</style>