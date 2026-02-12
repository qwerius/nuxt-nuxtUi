<template>
   
  
   
  <UPage class=" min-h-screen ">
 <UPageHero  
 description="Project pengembangan web app fullstack Golang Python TypeScript"
 headline="New release" >
 <template #title>
    Digital Hub & <span class='bedawarna'>Code</span>
  </template>
      <template #top>
        <HeroBackground />
        <StarsBg />
        <MusicBg />
      </template>

      
    </UPageHero>
    <UContainer >
    <!-- Section: Cards contoh -->
    <section class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12 ">
      <UCard class="rounded-lg shadow p-6 flex flex-col items-center text-center">
  <!-- Container lingkaran, lebarnya sama dengan card -->
  <div class="w-full flex justify-center mb-4">
    <div class="w-24 h-24 rounded-full overflow-hidden bg-gray-300 dark:bg-secondary-500 flex items-center justify-center">
      <img
        :src="fileExists ? '/images/card.jpg' : fallbackImage"
        class="w-full h-full object-cover"
      />
    </div>
  </div>

  <!-- Judul -->
  <h2 class="text-xl font-semibold mb-2">Judul Card 1</h2>

  <!-- Deskripsi -->
  <p>Deskripsi singkat card 1.</p>
</UCard>



      <UCard class="rounded-lg shadow p-6 flex flex-col items-center text-center">
  <!-- Container lingkaran, lebarnya sama dengan card -->
  <div class="w-full flex justify-center mb-4">
    <div class="w-24 h-24 rounded-full overflow-hidden bg-gray-300 dark:bg-secondary-500 flex items-center justify-center">
      <img
        :src="fileExists ? '/images/card.jpg' : fallbackImage"
        class="w-full h-full object-cover"
      />
    </div>
  </div>

  <!-- Judul -->
  <h2 class="text-xl font-semibold mb-2">Judul Card 1</h2>

  <!-- Deskripsi -->
  <p>Deskripsi singkat card 1.</p>
</UCard>


      <UCard class="rounded-lg shadow p-6 flex flex-col items-center text-center">
  <!-- Container lingkaran, lebarnya sama dengan card -->
  <div class="w-full flex justify-center mb-4">
    <div class="w-24 h-24 rounded-full overflow-hidden bg-gray-300 dark:bg-secondary-500 flex items-center justify-center">
      <img
        :src="fileExists ? '/images/card.jpg' : fallbackImage"
        class="w-full h-full object-cover"
      />
    </div>
  </div>

  <!-- Judul -->
  <h2 class="text-xl font-semibold mb-2">Judul Card 1</h2>

  <!-- Deskripsi -->
  <p>Deskripsi singkat card 1.</p>
</UCard>

    </section>

    <!-- Section: Teks contoh -->
    <section class="mb-12">
      <h2 class="text-3xl font-bold mb-4">Judul Section</h2>
      <p class="mb-2">
        Ini adalah contoh paragraf. Kamu bisa menambahkan teks, link, atau elemen lain di sini.
      </p>
      <p >
        Tailwind CSS digunakan untuk spacing, font, dan layout sehingga halaman responsif.
      </p>
    </section>
</UContainer>
  </UPage>
  
</template>

<script setup>
import { fallbackImage } from '~/composables/useImageFallback'
const fileExists = ref(false)

definePageMeta({
  layout: 'default',
  title: 'Home'
})
useSeoMeta({
  title: 'Home', // ini akan menggantikan %s
})

</script>
<style scoped>
/* Styling untuk bagian Inovasi Teknologi */
.bedawarna {
  color: var(--ui-primary); /* Ganti dengan warna yang kamu inginkan */
  font-weight: bold; /* Opsional, jika ingin lebih tebal */
}
</style>