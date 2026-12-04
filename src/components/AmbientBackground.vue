<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const props = defineProps({ paused: Boolean });
const root = ref(null);
const ready = ref(false);
let frame = 0;
let finePointer;
let reducedMotion;

// A soft light follows the mouse across the dot grid; touch devices and reduced motion keep it still.
function onPointerMove(event) {
  if (props.paused || event.pointerType !== 'mouse' || frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    root.value?.style.setProperty('--pointer-x', `${event.clientX}px`);
    root.value?.style.setProperty('--pointer-y', `${event.clientY}px`);
  });
}
onMounted(() => {
  ready.value = true;
  finePointer = matchMedia('(pointer: fine)');
  reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (finePointer.matches && !reducedMotion.matches) window.addEventListener('pointermove', onPointerMove, { passive: true });
});
onUnmounted(() => {
  window.removeEventListener('pointermove', onPointerMove);
  cancelAnimationFrame(frame);
});
</script>

<template>
  <div ref="root" class="ambient" :class="{ 'is-ready': ready, 'is-paused': paused }" aria-hidden="true">
    <div class="ambient-glow glow-primary"></div>
    <div class="ambient-glow glow-secondary"></div>
    <div class="ambient-spotlight"></div>
  </div>
</template>

<style scoped>
/* Two still, soft glows in opposite corners; the dot grid only appears around the mouse pointer. */
.ambient { --pointer-x: -100vw; --pointer-y: -100vh; position: fixed; inset: 0; z-index: -1; overflow: hidden; pointer-events: none; background: var(--bg); }
.ambient-glow { position: absolute; border-radius: 50%; }
.glow-primary { width: 64vmax; height: 64vmax; top: -34vmax; right: -26vmax; background: radial-gradient(circle, rgb(0 52 222 / .2) 0, rgb(0 52 222 / .07) 40%, transparent 70%); }
.glow-secondary { width: 46vmax; height: 46vmax; bottom: -28vmax; left: -22vmax; background: radial-gradient(circle, rgb(3 16 180 / .16) 0, rgb(3 16 180 / .05) 40%, transparent 70%); }
.ambient-spotlight { position: absolute; inset: 0; background-image: radial-gradient(circle, rgb(143 166 255 / .55) 1px, transparent 1.4px); background-size: 28px 28px; mask-image: radial-gradient(220px circle at var(--pointer-x) var(--pointer-y), #000, transparent 75%); opacity: 0; transition: opacity .6s; }
.is-ready .ambient-spotlight { opacity: 1; }
.is-paused .ambient-spotlight { opacity: 0; }
@media (pointer: coarse) { .ambient-spotlight { display: none; } }
</style>
