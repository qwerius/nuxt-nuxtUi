<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface SmokeParticle {
  x: number
  y: number
  size: number
  driftX: number
  duration: number
}

const props = withDefaults(defineProps<{
  particleCount?: number
  color?: string
  speed?: 'slow' | 'normal' | 'fast'
  size?: { min: number; max: number }
}>(), {
  particleCount: 50,
  color: 'rgba(255,255,255,0.5)',
  speed: 'normal',
  size: () => ({ min: 20, max: 60 })
})

const speedMap = { slow: 15, normal: 10, fast: 6 }

const smokeParticles = ref<SmokeParticle[]>([])

const generateSmoke = () => {
  if (!process.client) return

  const container = document.querySelector('.smoke-container') as HTMLElement
  const w = container?.clientWidth || window.innerWidth
  const h = container?.clientHeight || window.innerHeight

  const particles: SmokeParticle[] = []

  for (let i = 0; i < props.particleCount; i++) {
    particles.push({
      x: Math.random() * w,
      y: h + Math.random() * 50, // mulai di bawah container
      size: Math.random() * (props.size.max - props.size.min) + props.size.min,
      driftX: (Math.random() - 0.5) * 100,
      duration: speedMap[props.speed] + Math.random() * 5
    })
  }

  smokeParticles.value = particles
}

onMounted(() => generateSmoke())
</script>

<template>
  <div class="smoke-container absolute pointer-events-none z-[-1] inset-y-0 inset-x-5 sm:inset-x-7 lg:inset-x-9 overflow-hidden">
    <div
      v-for="(p, idx) in smokeParticles"
      :key="idx"
      class="smoke-particle absolute rounded-full"
      :style="{
        left: p.x + 'px',
        top: p.y + 'px',
        width: p.size + 'px',
        height: p.size + 'px',
        backgroundColor: props.color,
        animationDuration: p.duration + 's',
        transform: `translateX(${p.driftX}px)`
      }"
    />
  </div>
</template>

<style scoped>
.smoke-particle {
  filter: blur(15px);
  animation-name: driftUp;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes driftUp {
  0% {
    transform: translateY(0);
    opacity: 0;
  }
  30% {
    opacity: 1; /* muncul perlahan */
  }
  70% {
    opacity: 1; /* tetap terlihat */
  }
  100% {
    transform: translateY(-600px); /* naik */
    opacity: 0; /* hilang */
  }
}
</style>
