<template>
  <div class="boxes-wrapper absolute inset-0">
    <div
      v-for="(box, index) in boxes"
      :key="index"
      class="box"
      :style="{
        backgroundColor: props.color,
        width: box.size,
        height: box.size,
        animationDuration: box.duration,
        animationDelay: box.delay,
        left: box.left,
        top: box.top,
        opacity: 0,  // Mulai dengan opacity 0
        '--scaleStart': box.scaleStart,
        '--scaleEnd': box.scaleEnd,
        '--maxOpacity': box.maxOpacity,
        '--shakeStrengthX': box.shakeStrengthX,
        '--shakeStrengthY': box.shakeStrengthY,
        '--rotation': box.rotation
      }"
    ></div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  boxCount?: number
  color?: string
  speed?: 'slow' | 'normal' | 'fast'
  maxOpacity?: number  // Menambahkan maxOpacity
}>(), {
  boxCount: 30,      // Jumlah kotak
  color: 'var(--ui-primary)', // Warna kotak
  speed: 'normal',   // Kecepatan animasi
  maxOpacity: 0.2      // Nilai maksimal opacity (default 1)
})

const speedMap = {
  slow: { duration: 3 },
  normal: { duration: 1.5 },
  fast: { duration: 0.75 }
}

// Mengatur durasi berdasarkan kecepatan yang dipilih
const animationDuration = computed(() => {
  return speedMap[props.speed].duration
})

// Fungsi untuk menghasilkan kotak secara acak
const generateRandomBoxes = () => {
  return Array.from({ length: props.boxCount }, (_, index) => ({
    left: `${Math.random() * 100}%`, // Posisi horizontal acak
    top: `${Math.random() * 100}%`,  // Posisi vertikal acak
    size: `${Math.random() * (100 - 20) + 20}px`, // Ukuran kotak acak (lebar dan tinggi sama)
    duration: `${Math.random() * (animationDuration.value) + 1.5}s`, // Durasi animasi acak
    delay: `${Math.random() * 2}s`, // Delay acak agar kotak mulai pada waktu yang berbeda
    scaleStart: `${Math.random() * (0.8 - 0) + 0.1}`, // Nilai scale mulai acak antara 0.1 dan 0.5
    scaleEnd: `${Math.random() * (2 - 1.2) + 1.2}`, // Nilai scale akhir acak antara 1.2 dan 2
    maxOpacity: props.maxOpacity ? props.maxOpacity : 1, // Menggunakan maxOpacity yang diberikan di props
    shakeStrengthX: `${Math.random() * 10 + 1}px`, // Kekuatan shake horizontal acak
    shakeStrengthY: `${Math.random() * 5 + 1}px`,  // Kekuatan shake vertikal acak
    rotation: `${Math.random() * 15 - 7.5}deg` // Rotasi acak antara -7.5° hingga 7.5° untuk efek lebih natural
  }))
}

// Simpan array kotak yang dihasilkan
const boxes = reactive(generateRandomBoxes())
</script>

<style scoped>
.box-container {
  position: relative;
  height: 400px; /* Tinggi container */
  width: 100%;
  background-color: transparent; /* Set background to transparent */
  overflow: hidden;
}

.boxes-wrapper {
  position: absolute;
  inset: 0;
}

.box {
  position: absolute;
  animation: zoomAndShake linear infinite;
}

@keyframes zoomAndShake {
  0% {
    transform: scale(var(--scaleStart)) rotate(var(--rotation)); /* Mulai dengan nilai scale kecil dan rotasi acak */
    opacity: 0; /* Mulai dengan opacity 0 */
    transform: translateX(0) translateY(0); /* Posisi awal */
  }
  20% {
    transform: scale(var(--scaleStart)) translateX(var(--shakeStrengthX)) translateY(var(--shakeStrengthY)) rotate(var(--rotation)); /* Gerakan shake acak */
  }
  50% {
    transform: scale(var(--scaleEnd)) translateX(0) translateY(0) rotate(var(--rotation)); /* Perbesar kotak dengan scale acak */
    opacity: var(--maxOpacity); /* Menggunakan nilai maksimal opacity */
  }
  70% {
    transform: scale(var(--scaleEnd)) translateX(calc(-1 * var(--shakeStrengthX))) translateY(var(--shakeStrengthY)) rotate(var(--rotation)); /* Gerakan shake ke arah berlawanan */
  }
  100% {
    transform: scale(var(--scaleStart)) rotate(var(--rotation)); /* Kembali ke ukuran awal */
    opacity: 0; /* Kembali transparan */
    transform: translateX(0) translateY(0); /* Kembali ke posisi semula */
  }
}
</style>
