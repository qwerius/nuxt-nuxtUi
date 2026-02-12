<script setup lang="ts">
import { onMounted } from 'vue'

interface Dust {
  x: number
  y: number
  size: number
  opacity: number
  driftX: number
  driftY: number
  sway: number
}

const props = withDefaults(defineProps<{
  dustCount?: number
  color?: string
  speed?: 'slow' | 'normal' | 'fast'
  size?: { min: number; max: number }
}>(), {
  dustCount: 300,
  color: 'var(--ui-primary)',
  speed: 'normal',
  size: (): { min: number; max: number } => ({ min: 2, max: 6 })
})


const speedMap = {
  slow: { duration: 30, opacity: 0.1, driftY: 200, sway: 20 },
  normal: { duration: 25, opacity: 0.15, driftY: 300, sway: 40 },
  fast: { duration: 20, opacity: 0.2, driftY: 400, sway: 60 }
}

const dustParticles = useState<{ slow: Dust[], normal: Dust[], fast: Dust[] }>('dustParticles', () => ({
  slow: [],
  normal: [],
  fast: []
}))

onMounted(() => {
  const generateDust = (count: number) => {
    return Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * (props.size.max - props.size.min) + props.size.min,
      opacity: speedMap[props.speed].opacity,
      driftX: (Math.random() - 0.5) * speedMap[props.speed].sway,
      driftY: speedMap[props.speed].driftY * Math.random(),
      sway: (Math.random() - 0.5) * 30 // gerakan melengkung kecil
    }))
  }

  dustParticles.value = {
    slow: generateDust(Math.floor(props.dustCount * 0.3)),
    normal: generateDust(Math.floor(props.dustCount * 0.3)),
    fast: generateDust(Math.floor(props.dustCount * 0.4))
  }
})

const dustLayers = computed(() => [
  { particles: dustParticles.value.fast, ...speedMap.fast },
  { particles: dustParticles.value.normal, ...speedMap.normal },
  { particles: dustParticles.value.slow, ...speedMap.slow }
])
</script>

<template>
  <div class="absolute pointer-events-none z-[-1] inset-0 overflow-hidden">
    <div
      v-for="(layer, index) in dustLayers"
      :key="index"
      class="dust-layer"
    >
      <div
        v-for="(dust, i) in layer.particles"
        :key="i"
        class="dust absolute rounded-full"
        :style="{
          left: dust.x + 'px',
          top: dust.y + 'px',
          width: dust.size + 'px',
          height: dust.size + 'px',
          backgroundColor: props.color,
          opacity: 0,
          filter: 'blur(3px)',
          '--dx': dust.driftX + 'px',
          '--dy': dust.driftY + 'px',
          '--sway': dust.sway + 'px',
          animationDuration: layer.duration + 's'
        }"
      />
    </div>
  </div>
</template>

<style scoped>
.dust-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.dust {
  animation-name: dustFloat;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}

@keyframes dustFloat {
  0% {
    transform: translate(0, 0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  50% {
    transform: translate(var(--dx, 0px), calc(var(--dy, 400px) / 2)) translateX(var(--sway, 0px));
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translate(var(--dx, 0px), -var(--dy, 400px)) translateX(calc(var(--sway, 0px) * -1));
    opacity: 0;
  }
}
</style>
