<script setup>
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { locales, rememberLocale, useI18n } from '../i18n.js';
import { localizedPath } from '../paths.js';

const route = useRoute();
const { locale, t } = useI18n();
const names = { de: 'Deutsch', en: 'English' };
// Pages without a translation (the 404 page) switch to the other language's main menu.
const options = computed(() => locales.map(code => ({
  code,
  to: route.meta.alternates?.[code] ? new URL(route.meta.alternates[code]).pathname : localizedPath('menu', code),
  current: code === locale.value,
})));
</script>

<template>
  <nav class="language-switch" :aria-label="t.nav.language">
    <template v-for="(option, index) in options" :key="option.code">
      <span v-if="index" class="language-divider" aria-hidden="true">/</span>
      <RouterLink :to="option.to" :hreflang="option.code" :lang="option.code" :aria-label="names[option.code]" :aria-current="option.current ? 'true' : undefined" @click="rememberLocale(option.code)">{{ option.code.toUpperCase() }}</RouterLink>
    </template>
  </nav>
</template>
