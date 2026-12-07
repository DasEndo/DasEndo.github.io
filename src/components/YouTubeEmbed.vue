<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from '../i18n.js';
import { localizedPath } from '../paths.js';

const props = defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  poster: { type: String, default: '' },
});
const { locale, t } = useI18n();
const playing = ref(false);
const videoId = computed(() => encodeURIComponent(props.id));

// Nothing loads from YouTube until the visitor asks for it. Without JavaScript, the link opens YouTube.
function play(event) {
  event.preventDefault();
  playing.value = true;
}
</script>

<template>
  <figure class="video">
    <div class="video-frame">
      <iframe
        v-if="playing"
        :src="`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`"
        :title="title"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
      <a v-else class="video-facade" data-nav :href="`https://www.youtube.com/watch?v=${videoId}`" :aria-label="`${t.projects.playVideo}: ${title}`" @click="play">
        <img v-if="poster" :src="poster" alt="" loading="lazy" decoding="async">
        <span class="play-button" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg></span>
        <span class="video-caption">{{ title }}</span>
      </a>
    </div>
    <figcaption v-if="!playing" class="video-notice">{{ t.projects.youtubeNote }} <RouterLink :to="`${localizedPath('privacy', locale)}#m328`">{{ t.projects.privacyLink }}</RouterLink></figcaption>
  </figure>
</template>

<style scoped>
.video { margin: 0; }
.video-frame { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius); background: radial-gradient(circle at 70% 20%, rgb(0 52 222 / .35), transparent 60%), var(--surface); }
iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.video-facade { position: absolute; inset: 0; display: grid; place-items: center; }
.video-facade img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .7; transition: opacity .25s; }
.play-button { position: relative; display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: var(--accent); color: #fff; box-shadow: 0 0 0 8px rgb(0 52 222 / .25); transition: transform .2s, box-shadow .2s; }
.play-button svg { width: 26px; height: 26px; margin-left: 3px; }
.video-facade:hover .play-button, .video-facade:focus-visible .play-button { transform: scale(1.06); box-shadow: 0 0 0 12px rgb(0 52 222 / .3); }
.video-facade:hover img, .video-facade:focus-visible img { opacity: .85; }
.video-caption { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px 18px; background: linear-gradient(transparent, rgb(0 0 0 / .65)); font-size: 13px; }
.video-notice { margin-top: 10px; color: var(--muted); font-size: 12px; line-height: 1.6; }
.video-notice a { color: var(--text-soft); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 3px; transition: color .18s, text-decoration-color .18s; }
.video-notice a:hover, .video-notice a:focus-visible { color: #fff; text-decoration-color: var(--accent-ink); }
.video-frame { transition: border-color .2s; }
.video-frame:has(.video-facade:hover), .video-frame:has(.video-facade:focus-visible) { border-color: rgb(139 163 255 / .45); }
</style>
