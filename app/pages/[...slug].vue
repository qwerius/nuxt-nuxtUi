<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'


definePageMeta({
  layout: 'docs'
})
const config = useAppConfig()
const route = useRoute()
const { toc } = useAppConfig()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const { data: page } = await useAsyncData(route.path, () => queryCollection('docs').path(route.path).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
  return queryCollectionItemSurroundings('docs', route.path, {
    fields: ['description']
  })
})

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

const headline = computed(() => findPageHeadline(navigation?.value, page.value?.path))

defineOgImageComponent('Docs', {
  headline: headline.value
})

const links = config.toc?.bottom?.links?.map(link => ({
  icon: link.icon,
  label: link.label,
  to: link.to,
  target: link.target,

})) ?? []

const pageTime = (page.value as { time?: string })?.time || 'Tidak ada waktu tersedia'

</script>

<template>
  <UPage v-if="page">

    <UPageHeader :title="page.title" :description="page.description" :headline="headline">

      <template #links>
        <UButton v-for="(link, index) in page.links" :key="index" v-bind="link" />

        <PageHeaderLinks />

      </template>

    </UPageHeader>

    <UPageBody>
      <ContentRenderer v-if="page" :value="page" />

      <USeparator v-if="surround?.length" />

      <UContentSurround :surround="surround" />
    </UPageBody>

    <template #right v-if="page?.body?.toc?.links?.length" >
      <UContentToc :title="'Daftar Isi Halaman'" :links="page.body?.toc?.links" highlight>
        <template v-if="toc?.bottom" #bottom>
          <div class="hidden lg:block space-y-6" :class="{ 'mt-6!': page.body?.toc?.links?.length }">
            <USeparator v-if="page.body?.toc?.links?.length" type="dashed" />

            <UPageLinks :title="toc.bottom.title" :links="links" class="bg-elevated p-4" />
            
              <img src="/images/bajak_laut.webp" />
            
          </div>
        </template>
      </UContentToc>
    </template>
  </UPage>
</template>