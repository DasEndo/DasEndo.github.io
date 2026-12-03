<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';
import AmbientBackground from './components/AmbientBackground.vue';
import LanguageSwitch from './components/LanguageSwitch.vue';
import { profile } from './content/profile.js';
import { menuPages } from './pages.js';
import { localizedPath } from './paths.js';
import { headTags } from './metadata.js';
import { rememberLocale, useI18n } from './i18n.js';

const route = useRoute();
const router = useRouter();
const { locale, t } = useI18n();
const view = ref(null);
const paused = ref(false);
const items = computed(() => menuPages(locale.value));
const homePath = computed(() => localizedPath('menu', locale.value));
// Project pages belong to the projects entry, so returning to the menu keeps it selected.
const sectionOf = meta => (meta.page === 'project' ? 'projects' : meta.page);
let previousSelection = sectionOf(route.meta) === 'menu' ? 'projects' : sectionOf(route.meta);
let shouldFocus = false;

function skipToContent() {
  document.querySelector('main h1')?.focus();
}
function updateMetadata() {
  document.title = route.meta.title;
  document.documentElement.lang = locale.value;
  document.head.querySelectorAll('[data-head]').forEach(element => element.remove());
  for (const { tag, attrs } of headTags(route.meta)) {
    const element = document.createElement(tag);
    element.setAttribute('data-head', '');
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    document.head.append(element);
  }
}
async function focusScreen() {
  if (!shouldFocus) return;
  await nextTick();
  if (route.meta.page === 'menu') view.value?.focusItem(previousSelection);
  else document.querySelector('main h1')?.focus({ preventScroll: true });
  shouldFocus = false;
}
function onKeydown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select, dialog, [contenteditable]')) return;
  if (event.key === 'Escape' && route.meta.page !== 'menu') {
    router.push(route.meta.parent ?? homePath.value);
  } else if (route.meta.page === 'menu' && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
    event.preventDefault();
    view.value?.moveFocus(event.key === 'ArrowDown' ? 1 : -1);
  }
}
watch(() => route.path, () => {
  if (sectionOf(route.meta) !== 'menu' && route.meta.page !== 'notfound') previousSelection = sectionOf(route.meta);
  shouldFocus = true;
  if (typeof document !== 'undefined') {
    updateMetadata();
    if (route.meta.page !== 'notfound') rememberLocale(locale.value);
  }
});
onMounted(() => {
  updateMetadata();
  document.addEventListener('keydown', onKeydown);
});
onUnmounted(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
  <AmbientBackground :paused="paused" />
  <button class="skip-link" type="button" @click="skipToContent">{{ t.ui.skip }}</button>
  <div class="site-shell">
    <header class="site-header">
      <RouterLink :to="homePath" class="wordmark" :aria-label="t.ui.homeLabel">{{ profile.name }}</RouterLink>
      <LanguageSwitch />
    </header>

    <main id="main-content">
      <RouterView v-slot="{ Component }">
        <Transition name="screen" mode="out-in" @after-enter="focusScreen">
          <component :is="Component" :key="route.path" ref="view" v-bind="route.meta.page === 'menu' ? { items } : {}" />
        </Transition>
      </RouterView>
    </main>

    <footer class="site-footer">
      <span>{{ t.ui.location }}</span>
      <div class="footer-actions">
        <button class="motion-toggle" type="button" :aria-pressed="paused" @click="paused = !paused">{{ paused ? t.ui.resumeMotion : t.ui.pauseMotion }}</button>
        <RouterLink :to="localizedPath('legal', locale)">{{ t.nav.legal }}</RouterLink>
        <RouterLink :to="localizedPath('privacy', locale)">{{ t.nav.privacy }}</RouterLink>
        <a :href="profile.github">GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  </div>
</template>
