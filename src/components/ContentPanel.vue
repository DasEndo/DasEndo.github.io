<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from '../i18n.js';
import { localizedPath } from '../paths.js';

const props = defineProps({
  title: { type: String, required: true },
  // Defaults to the main menu of the current language.
  back: { type: Object, default: null },
  wide: Boolean,
  // Long text: arrow keys scroll instead of jumping between links.
  reading: Boolean,
});
const { locale, t } = useI18n();
const backLink = computed(() => props.back ?? { to: localizedPath('menu', locale.value), label: t.value.ui.back });
</script>

<template>
  <section class="content-panel" :class="{ 'is-wide': wide }" aria-labelledby="panel-title" :data-reading="reading || undefined">
    <RouterLink :to="backLink.to" class="back-link" data-nav>{{ backLink.label }}</RouterLink>
    <slot name="eyebrow" />
    <h1 id="panel-title" tabindex="-1">{{ title }}</h1>
    <slot />
  </section>
</template>
