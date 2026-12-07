<script setup>
import { ref } from 'vue';
import YouTubeEmbed from './YouTubeEmbed.vue';
import { useI18n } from '../i18n.js';

defineProps({
  items: { type: Array, required: true },
  label: { type: String, required: true },
});
const { t, l } = useI18n();
const dialog = ref(null);
const active = ref(null);

// Without JavaScript, image links open the full-size file.
function openImage(event, item) {
  if (!dialog.value?.showModal) return;
  event.preventDefault();
  active.value = item;
  dialog.value.showModal();
}
function closeOnBackdrop(event) {
  if (event.target === dialog.value) dialog.value.close();
}
</script>

<template>
  <section class="media-gallery" :aria-label="label">
    <template v-for="(item, index) in items" :key="item.src ?? item.id">
      <div :class="index === 0 ? 'media-lead' : 'media-item'">
        <YouTubeEmbed v-if="item.type === 'youtube'" :id="item.id" :title="l(item.title) ?? 'YouTube'" :poster="item.poster" />
        <a v-else class="media-image" data-nav :href="item.src" :aria-label="`${t.projects.openImage}: ${l(item.alt)}`" @click="openImage($event, item)">
          <img :src="item.src" :alt="l(item.alt)" loading="lazy" decoding="async">
        </a>
      </div>
    </template>
    <dialog ref="dialog" class="lightbox" :aria-label="active ? l(active.alt) : t.projects.openImage" @click="closeOnBackdrop" @close="active = null">
      <img v-if="active" :src="active.src" :alt="l(active.alt)">
      <button type="button" class="lightbox-close" autofocus @click="dialog.close()">{{ t.projects.close }} <span aria-hidden="true">×</span></button>
    </dialog>
  </section>
</template>

<style scoped>
.media-gallery { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 40px 0 8px; }
.media-lead { grid-column: 1 / -1; }
.media-image { display: block; aspect-ratio: 16 / 9; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); cursor: zoom-in; }
.media-image img { width: 100%; height: 100%; object-fit: cover; transition: transform .35s ease, opacity .2s; }
.media-image { transition: border-color .2s, box-shadow .2s; }
.media-image:hover, .media-image:focus-visible { border-color: rgb(139 163 255 / .45); box-shadow: 0 18px 40px -20px rgb(0 52 222 / .6); }
.media-image:hover img, .media-image:focus-visible img { transform: scale(1.025); }
.lightbox { max-width: min(94vw, 1400px); max-height: 92vh; padding: 0; border: 1px solid var(--line-strong); border-radius: var(--radius); background: var(--surface); color: var(--text); overflow: visible; }
.lightbox::backdrop { background: rgb(4 5 9 / .86); backdrop-filter: blur(6px); }
.lightbox img { display: block; max-width: min(94vw, 1400px); max-height: 92vh; object-fit: contain; border-radius: var(--radius); }
.lightbox-close { position: absolute; top: -46px; right: 0; padding: 8px 4px; border: 0; background: none; color: var(--text-soft); font-size: 13px; cursor: pointer; }
.lightbox-close:hover { color: #fff; }
@media (max-width: 600px) { .media-gallery { grid-template-columns: 1fr; } }
</style>
