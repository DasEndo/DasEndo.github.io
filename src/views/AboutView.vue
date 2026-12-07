<script setup>
import { RouterLink } from 'vue-router';
import ContentPanel from '../components/ContentPanel.vue';
import { useI18n } from '../i18n.js';
import { localizedPath } from '../paths.js';

const { locale, t } = useI18n();
</script>

<template>
  <ContentPanel :title="t.about.title">
    <div class="prose"><p v-for="paragraph in t.about.paragraphs" :key="paragraph">{{ paragraph }}</p></div>
    <nav class="inline-links" :aria-label="t.about.linksLabel">
      <RouterLink :to="localizedPath('projects', locale)" data-nav>{{ t.about.links.projects }} <span aria-hidden="true">→</span></RouterLink>
      <RouterLink :to="localizedPath('contact', locale)" data-nav>{{ t.about.links.contact }} <span aria-hidden="true">→</span></RouterLink>
    </nav>
  </ContentPanel>
</template>
