<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router';
import AmbientBackground from './components/AmbientBackground.vue';
import LanguageSwitch from './components/LanguageSwitch.vue';
import { profile } from './content/profile.js';
import { menuPages } from './pages.js';
import { localizedPath } from './paths.js';
import { headTags } from './metadata.js';
import { nextMenuIndex } from './navigation.js';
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
let previousPath = null;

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
  else {
    // Returning from a project selects its card again, like the main menu does.
    const origin = previousPath && [...document.querySelectorAll('main [data-nav]')].find(link => link.getAttribute('href') === previousPath);
    (origin ?? document.querySelector('main h1'))?.focus({ preventScroll: !origin });
  }
  shouldFocus = false;
}
function onKeydown(event) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select, dialog, [contenteditable]')) return;
  // Escape and Backspace act like the back link: project page → projects, other pages → main menu.
  if (['Escape', 'Backspace'].includes(event.key) && route.meta.page !== 'menu') {
    event.preventDefault();
    router.push(route.meta.parent ?? homePath.value);
  } else if (event.key in arrowDirections) {
    if (route.meta.page === 'menu') {
      event.preventDefault();
      view.value?.moveFocus(arrowDirections[event.key]);
    } else {
      moveContentFocus(event, arrowDirections[event.key]);
    }
  }
}
const arrowDirections = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 };
// On content pages, arrow keys step through the page's main links (marked with data-nav).
// Reading pages (long legal text) keep scrolling with the arrows until one of those links has focus.
function moveContentFocus(event, direction) {
  const items = [...document.querySelectorAll('main [data-nav]')].filter(element => element.getClientRects().length);
  const index = items.indexOf(document.activeElement);
  if (!items.length || (index < 0 && document.querySelector('main [data-reading]'))) return;
  event.preventDefault();
  if (index >= 0) {
    items[nextMenuIndex(index, direction, items.length)].focus();
    return;
  }
  // From the heading or elsewhere, continue with the nearest link in the arrow's direction.
  // Without focus (fresh page load), start at the heading so the first step skips the back link.
  const current = document.activeElement === document.body ? document.querySelector('main h1') ?? document.body : document.activeElement;
  const follows = item => Boolean(current.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING);
  const target = direction > 0 ? items.find(follows) ?? items[0] : items.findLast(item => !follows(item)) ?? items.at(-1);
  target.focus();
}
watch(() => route.path, (path, oldPath) => {
  previousPath = oldPath;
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
